import { doc, setDoc, getDocFromServer, getDocsFromServer, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './index';
import { getSyncedRev, setSyncedRev, isDirty, clearDirty, syncableKeys, syncedRevs, isOrphan } from '../utils/storage';
import { saveLosing } from '../utils/backups';

/* Identyfikator wersji dokumentu. Nieprzezroczysty — porownywany WYLACZNIE na
   rownosc, nigdy na kolejnosc. Dlatego rozjazd zegarow miedzy urzadzeniami nie
   wplywa na poprawnosc scalania. */
const newRev = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

function readLocal(key) {
  const raw = localStorage.getItem(key);
  if (raw === null) return { present: false, value: null };
  try { return { present: true, value: JSON.parse(raw) }; }
  catch { return { present: false, value: null }; }
}

/* Rowna tresc bez wzgledu na kolejnosc pol (Firestore jej nie zachowuje) */
const stable = v => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x)
  ? Object.fromEntries(Object.keys(x).sort().map(n => [n, x[n]])) : x));

function acceptCloud(key, value, rev) {
  localStorage.setItem(key, JSON.stringify(value));
  if (rev) setSyncedRev(key, rev);
  clearDirty(key);
}

/* Bez internetu SDK nie zglasza bledu zapisu: `setDoc` czeka na polaczenie bez
   konca, a `getDocs` oddaje pusta odpowiedz z pamieci. Dlatego czytamy wprost
   z serwera i nie czekamy dluzej niz WAIT. */
const WAIT = 8000;
const LATE = 'timeout';
const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
function inTime(promise, ms) {
  let t;
  return Promise.race([promise, new Promise((_, no) => { t = setTimeout(() => no(new Error(LATE)), ms); })]).finally(() => clearTimeout(t));
}

/**
 * Zapisuje jeden klucz do Firestore. Po sukcesie klucz przestaje byc "brudny",
 * a jego `rev` staje sie wspolnym punktem odniesienia z chmura.
 */
export async function cloudSave(uid, key, value) {
  if (!db) return null;
  const rev = newRev();
  /* Firestore odrzuca pola o wartosci `undefined` (np. initiativeBonus jako
     sentinel "brak nadpisania") — round-trip przez JSON usuwa je rekurencyjnie.
     `value ?? null` chroni przed zgubieniem calego pola, gdy sama wartosc jest
     undefined: JSON.stringify wycialby wtedy klucz `value`, a reguly wymagaja
     jego obecnosci. */
  const payload = JSON.parse(JSON.stringify({ value: value ?? null, rev }));
  /* updatedAt dokladany PO round-tripie — serverTimestamp() to sentinel SDK,
     ktory nie przetrwalby serializacji. */
  await setDoc(doc(db, 'users', uid, 'data', key), { ...payload, updatedAt: serverTimestamp() });
  setSyncedRev(key, rev);
  /* Zapis mogl czekac na polaczenie, a wartosc zmienic sie w tym czasie: wtedy
     klucz zostaje brudny, bo nowsza zmiana nie dotarla jeszcze do chmury. */
  const now = readLocal(key);
  if (!now.present || JSON.stringify(now.value ?? null) === JSON.stringify(payload.value)) clearDirty(key);
  return rev;
}

/**
 * Zapis w trakcie pracy. Aplikacja bywa otwarta calymi dniami, wiec w chmurze moze
 * juz lezec zmiana z innego urzadzenia: zanim ja nadpiszemy, odkladamy ja do kopii.
 * Bez polaczenia nic nie wysylamy (SDK nadpisaloby chmure w ciemno po powrocie
 * internetu): klucz zostaje brudny, a App nadrobi to pelna synchronizacja.
 */
export const UNSENT = 'hj-unsent';
const inFlight = new Map();
export async function saveChecked(uid, key, value) {
  if (!db) return null;
  const later = () => { window.dispatchEvent(new Event(UNSENT)); return null; };
  if (isOffline()) return later();
  if (!inFlight.has(key)) {
    try {
      const d = (await inTime(getDocFromServer(doc(db, 'users', uid, 'data', key)), 4000)).data();
      if (d?.rev && d.rev !== getSyncedRev(key) && stable(d.value) !== stable(value)) await inTime(saveLosing(new Map([[key, d]]), [key]), 3000).catch(() => {});
    } catch (e) { if (e.message === LATE || e.code === 'unavailable') return later(); }
    /* W tym czasie wartosc mogla sie zmienic; nowsza ma swoj wlasny zapis w kolejce */
    const now = readLocal(key);
    if (!now.present || JSON.stringify(now.value ?? null) !== JSON.stringify(value ?? null)) return null;
  }
  const sent = cloudSave(uid, key, value);
  inFlight.set(key, sent);
  try { return await sent; } finally { if (inFlight.get(key) === sent) inFlight.delete(key); }
}

/**
 * JEDNA dwukierunkowa synchronizacja — cala obsluga przycisku "Synchronizuj
 * dane" i logowania. Najpierw wypycha lokalne zmiany, potem pobiera z chmury
 * to, czego to urzadzenie jeszcze nie widzialo.
 *
 * Zwraca { pushed, pulled, keptLocal, error? } — listy kluczy.
 * `keptLocal` to prawdziwe kolizje: byly lokalne zmiany I chmura miala nowa
 * wersje. Wygrywa lokalna, bo na tym urzadzeniu uzytkownik wlasnie pracuje —
 * ale jest to raportowane, zeby nie stalo sie po cichu.
 *
 * `offline: true` = brak polaczenia: niczego nie zmieniono albo czesc zapisow
 * nie zostala potwierdzona. Te klucze zostaja brudne i pojda nastepnym razem.
 */
export async function syncNow(uid, wait = WAIT) {
  const out = { pushed: [], pulled: [], keptLocal: [] };
  if (!db) return out;
  if (isOffline()) return { ...out, offline: true };
  /* Klucze wyslane w kroku 1. Snapshot chmury pochodzi SPRZED tych zapisow,
     wiec w kroku 2 wygladalyby na "nowa wersje w chmurze" i nadpisalyby to,
     co wlasnie wyslalismy. */
  const justPushed = new Set();

  /* Stan sprzed pobrania: co zapisalo sie w trakcie, jest nowsze niz ten odczyt */
  const before = syncedRevs();
  const cloud = new Map();
  try {
    const snap = await inTime(getDocsFromServer(collection(db, 'users', uid, 'data')), wait);
    snap.forEach(d => {
      const data = d.data();
      if ('value' in data) cloud.set(d.id, data);
    });
  } catch (e) {
    if (e.message === LATE || e.code === 'unavailable' || isOffline()) out.offline = true;
    else out.error = e.message;
    return out;
  }

  const cloudRevOf = key => {
    const d = cloud.get(key);
    return (d && typeof d.rev === 'string' && d.rev) ? d.rev : null;
  };

  /* ── 1. Wypchnij to, co lokalne ──────────────────────────────────────
     Kolizje trzeba wykryc TU, przed zapisem, bo udany zapis czysci flage.

     Klucz bez potwierdzonego `rev` (np. swiezo po migracji ze starego modelu)
     wypychamy tylko wtedy, gdy chmura nie ma dla niego wersji z `rev`. Gdy ma,
     wygrywa chmura (krok 2): zostala zapisana swiadomie przez urzadzenie
     dzialajace na nowym modelu, a nasza kopia jest sprzed migracji. Bez tego
     warunku kazde urzadzenie nadpisywaloby poprzednie i "wygrywalby" ten, kto
     zsynchronizowal sie ostatni. */
  const keys = syncableKeys();
  for (const key of keys) {
    const cRev = cloudRevOf(key), local = readLocal(key);
    if (isDirty(key) && cRev && cRev !== getSyncedRev(key) && local.present && stable(local.value) !== stable(cloud.get(key).value)) out.keptLocal.push(key);
  }
  /* Wersja z chmury zaraz zniknie, wiec najpierw odkladamy ja do kopii na urzadzeniu */
  if (out.keptLocal.length) await inTime(saveLosing(cloud, out.keptLocal), 3000).catch(() => {});

  for (const key of keys) {
    const dirty = isDirty(key);
    const synced = getSyncedRev(key);
    const cRev = cloudRevOf(key);
    const neverSynced = !synced && !cRev;
    if (!dirty && !neverSynced) continue;
    const local = readLocal(key);
    if (!local.present) continue;
    justPushed.add(key);   // takze niepotwierdzony zapis: krok 2 nie moze cofnac jego wartosci
    try { await inTime(cloudSave(uid, key, local.value), wait); out.pushed.push(key); }
    catch (e) {
      if (e.message === LATE) { out.offline = true; return out; }
      out.error = e.message;
    }
  }

  /* ── 2. Pobierz z chmury to, czego nie mamy ──────────────────────────
     Po kroku 1 brudne sa tylko klucze, ktorych zapis sie NIE udal — tych nie
     nadpisujemy, zeby nie zgubic lokalnej zmiany. */
  /* Lista bohaterow pierwsza: dane usunietych, ktore zostaly w chmurze, pomijamy */
  for (const [key, data] of [...cloud].sort(([a], [b]) => (b === 'hj_profiles') - (a === 'hj_profiles'))) {
    const cRev = cloudRevOf(key);
    if (justPushed.has(key)) continue;
    if (isDirty(key)) continue;
    if (!cRev) continue;                       // dokument legacy bez `rev`
    const synced = getSyncedRev(key);
    if (cRev === synced && localStorage.getItem(key) !== null) continue;   // juz to mamy
    if (isOrphan(key)) continue;
    if (synced !== (before.get(key) ?? null)) continue;   // zapisane stad juz po odczycie
    try { acceptCloud(key, data.value, cRev); out.pulled.push(key); }
    catch (e) { out.error = e.message; }       // pelna pamiec: zostaje poprzednia wersja
  }

  return out;
}
