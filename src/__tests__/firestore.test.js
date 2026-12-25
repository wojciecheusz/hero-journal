import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';

/* ── Mocki SDK Firestore ───────────────────────────────────────── */
const { setDocMock, getDocsMock, getDocMock } = vi.hoisted(() => ({
  setDocMock:  vi.fn(),
  getDocsMock: vi.fn(),
  getDocMock:  vi.fn(),
}));

const SERVER_TS = { __sentinel: 'serverTimestamp' };

vi.mock('firebase/firestore', () => ({
  doc:             (...args) => ({ path: args.slice(1).join('/') }),
  collection:      (...args) => ({ path: args.slice(1).join('/') }),
  setDoc:          setDocMock,
  getDocsFromServer: getDocsMock,
  getDocFromServer: getDocMock,
  serverTimestamp: () => SERVER_TS,
}));

vi.mock('../firebase/index.js', () => ({ db: { __mock: true } }));

const { cloudSave, saveChecked, syncNow, UNSENT } = await import('../firebase/firestore.js');
const { save, isDirty, getSyncedRev, setSyncedRev, markDirty, migrateSyncMarkers } =
  await import('../utils/storage.js');
const { losingHeroes } = await import('../utils/backups.js');

/* ── Pomocnicze ────────────────────────────────────────────────── */

// Reguly bez komentarzy — komentarze zawieraja przyklady skladni.
// Uwaga: w jsdom import.meta.url nie jest URL-em file://, wiec sciezka jest
// wzgledna wobec katalogu roboczego (vitest startuje z korzenia projektu).
const RULES = readFileSync('firestore.rules', 'utf8').replace(/\/\/.*$/gm, '');

function keyListFromRules(fnName) {
  const m = RULES.match(new RegExp(`${fnName}\\(\\[([^\\]]*)\\]\\)`));
  if (!m) throw new Error(`Nie znaleziono ${fnName}([...]) w firestore.rules`);
  return m[1].split(',').map(s => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean).sort();
}

const cloud = docs => ({ forEach: cb => docs.forEach(d => cb({ id: d.id, data: () => d.data })) });
const lastPayload = () => setDocMock.mock.calls.at(-1)[1];
const pushedKeys  = () => setDocMock.mock.calls.map(c => c[0].path.split('/').pop()).sort();

beforeEach(() => {
  setDocMock.mockReset().mockResolvedValue(undefined);
  getDocsMock.mockReset().mockResolvedValue(cloud([]));
  localStorage.clear();
});

/* ── Kontrakt: klient ↔ firestore.rules ────────────────────────── */
/* Rozjazd tych dwoch miejsc = PERMISSION_DENIED przy kazdym zapisie
   i cicha utrata synchronizacji miedzy urzadzeniami. */

describe('Kontrakt cloudSave() ↔ firestore.rules', () => {
  it('wysyla dokladnie te pola, ktore dopuszcza hasOnly() w regulach', async () => {
    await cloudSave('uid1', 'hj_char_p1', { name: 'Aria' });
    expect(Object.keys(lastPayload()).sort()).toEqual(keyListFromRules('hasOnly'));
  });

  it('reguly wymagaja (hasAll) dokladnie tych pol, ktore dopuszczaja (hasOnly)', () => {
    expect(keyListFromRules('hasAll')).toEqual(keyListFromRules('hasOnly'));
  });

  it('reguly NIE wymagaja value != null — hj_active_profile bywa nullem', () => {
    expect(RULES).not.toMatch(/value\s*!=\s*null/);
  });
});

/* ── cloudSave() ───────────────────────────────────────────────── */

describe('cloudSave()', () => {
  it('usuwa rekurencyjnie pola o wartosci undefined', async () => {
    await cloudSave('uid1', 'hj_char_p1', {
      name: 'Aria', initiativeBonus: undefined, hp: { current: 10, temp: undefined },
    });
    expect(lastPayload().value).toEqual({ name: 'Aria', hp: { current: 10 } });
  });

  it('zamienia undefined na null, zeby pole value nie zniknelo z dokumentu', async () => {
    await cloudSave('uid1', 'hj_active_profile', undefined);
    expect('value' in lastPayload()).toBe(true);
    expect(lastPayload().value).toBeNull();
  });

  it('uzywa serwerowego znacznika czasu, nie zegara urzadzenia', async () => {
    await cloudSave('uid1', 'hj_char_p1', { name: 'Aria' });
    expect(lastPayload().updatedAt).toBe(SERVER_TS);
  });

  it('nadaje niepusty rev, inny przy kazdym zapisie', async () => {
    await cloudSave('uid1', 'hj_char_p1', { n: 1 });
    const a = lastPayload().rev;
    await cloudSave('uid1', 'hj_char_p1', { n: 2 });
    expect(typeof a).toBe('string');
    expect(a.length).toBeGreaterThan(0);
    expect(a.length).toBeLessThanOrEqual(64);
    expect(lastPayload().rev).not.toBe(a);
  });

  it('po sukcesie potwierdza rev i czysci flage brudnego', async () => {
    save('hj_char_p1', { name: 'Aria' });
    expect(isDirty('hj_char_p1')).toBe(true);
    const rev = await cloudSave('uid1', 'hj_char_p1', { name: 'Aria' });
    expect(getSyncedRev('hj_char_p1')).toBe(rev);
    expect(isDirty('hj_char_p1')).toBe(false);
  });
});

describe('saveChecked()', () => {
  it('bez odpowiedzi serwera nic nie wysyla, zostawia klucz brudny i zglasza to aplikacji', async () => {
    const heard = vi.fn();
    window.addEventListener(UNSENT, heard, { once: true });
    getDocMock.mockRejectedValue(Object.assign(new Error('x'), { code: 'unavailable' }));
    save('hj_char_p1', { n: 1 });
    await saveChecked('uid1', 'hj_char_p1', { n: 1 });
    expect([setDocMock.mock.calls.length, isDirty('hj_char_p1'), heard.mock.calls.length]).toEqual([0, true, 1]);
  });
  it('pomija wartosc, ktora zmienila sie w trakcie sprawdzania', async () => {
    save('hj_char_p1', { n: 1 });
    getDocMock.mockImplementation(async () => { save('hj_char_p1', { n: 2 }); return { data: () => undefined }; });
    await saveChecked('uid1', 'hj_char_p1', { n: 1 });
    expect(setDocMock).not.toHaveBeenCalled();
    await saveChecked('uid1', 'hj_char_p1', { n: 2 });
    expect(lastPayload().value).toEqual({ n: 2 });
  });
});

/* ── migracja ──────────────────────────────────────────────────── */

describe('migrateSyncMarkers()', () => {
  it('usuwa stare hj_ts_* i NIE oznacza kluczy jako brudnych', () => {
    /* Regresja: oznaczanie wszystkiego jako brudne sprawialo, ze urzadzenie
       uwazalo kazda swoja wartosc za niezapisana zmiane i odmawialo przyjecia
       czegokolwiek z chmury — pobieranie po prostu nie dzialalo. */
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 1 }));
    localStorage.setItem('hj_ts_hj_char_p1', '12345');
    const r = migrateSyncMarkers();
    expect(r.removed).toBe(1);
    expect(localStorage.getItem('hj_ts_hj_char_p1')).toBeNull();
    expect(isDirty('hj_char_p1')).toBe(false);
  });

  it('jest jednorazowa', () => {
    migrateSyncMarkers();
    localStorage.setItem('hj_ts_x', '1');
    expect(migrateSyncMarkers().removed).toBe(0);
  });
});

/* ── syncNow() — jeden przycisk, oba kierunki ──────────────────── */

describe('syncNow()', () => {
  it('wypycha lokalne zmiany', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'lokalne' }));
    setSyncedRev('hj_char_p1', 'r1');
    markDirty('hj_char_p1');
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'stare' }, rev: 'r1' } },
    ]));
    const r = await syncNow('uid1');
    expect(r.pushed).toEqual(['hj_char_p1']);
    expect(lastPayload().value).toEqual({ n: 'lokalne' });
    expect(isDirty('hj_char_p1')).toBe(false);
    // krok 2 nie moze nadpisac tego, co wlasnie wyslalismy
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'lokalne' });
  });

  it('pobiera nowa wersje z chmury, gdy nie ma lokalnych zmian', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'stare' }));
    setSyncedRev('hj_char_p1', 'r1');
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'nowe' }, rev: 'r2' } },
    ]));
    const r = await syncNow('uid1');
    expect(r.pulled).toEqual(['hj_char_p1']);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'nowe' });
    expect(getSyncedRev('hj_char_p1')).toBe('r2');
  });

  it('PO MIGRACJI pobiera z chmury, gdy chmura ma juz wersje z rev', async () => {
    /* Dokladnie scenariusz zgloszony przez uzytkownika: tablet wyslal dane,
       PC ma wlasna (starsza) kopie bez potwierdzonego rev i musi ja przyjac.
       Wczesniej PC probowal wypchnac swoja i nadpisywal tablet. */
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'z PC' }));
    migrateSyncMarkers();
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'z tabletu' }, rev: 'rT' } },
    ]));
    const r = await syncNow('uid1');
    expect(r.pulled).toEqual(['hj_char_p1']);
    expect(r.pushed).toEqual([]);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'z tabletu' });
  });

  it('PO MIGRACJI wypycha, gdy chmura nie ma jeszcze wersji z rev', async () => {
    /* Druga strona tego samego: tablet synchronizuje sie pierwszy, chmura jest
       pusta albo ma tylko dokumenty legacy — wtedy to on zasila chmure. */
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'z tabletu' }));
    migrateSyncMarkers();
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'legacy' }, updatedAt: 1000 } },
    ]));
    const r = await syncNow('uid1');
    expect(r.pushed).toEqual(['hj_char_p1']);
    expect(r.pulled).toEqual([]);
    expect(lastPayload().value).toEqual({ n: 'z tabletu' });
  });

  it('przy prawdziwej kolizji zachowuje wersje lokalna i to raportuje', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'lokalne' }));
    setSyncedRev('hj_char_p1', 'r1');
    markDirty('hj_char_p1');
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'z chmury' }, rev: 'r2' } },
    ]));
    const r = await syncNow('uid1');
    expect(r.keptLocal).toEqual(['hj_char_p1']);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'lokalne' });
    expect(r.pushed).toEqual(['hj_char_p1']);
  });

  it('ta sama tresc w innej kolejnosci pol to nie kolizja', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ a: 1, b: { c: 2, d: 3 } }));
    setSyncedRev('hj_char_p1', 'r1');
    markDirty('hj_char_p1');
    getDocsMock.mockResolvedValue(cloud([{ id: 'hj_char_p1', data: { value: { b: { d: 3, c: 2 }, a: 1 }, rev: 'r2' } }]));
    expect((await syncNow('uid1')).keptLocal).toEqual([]);
  });

  it('przegrana wersja z chmury jest skladana w calego bohatera do kopii', () => {
    localStorage.setItem('hj_profiles', JSON.stringify([{ id: 'p1', name: 'A' }]));
    localStorage.setItem('hj_char_p1', JSON.stringify({ name: 'tu' }));
    localStorage.setItem('hj_npcs_p1', JSON.stringify([{ id: 1 }]));
    const there = new Map([['hj_profiles', { value: [{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }] }], ['hj_char_p1', { value: { name: 'tam' } }], ['hj_char_p2', { value: { name: 'B' } }]]);
    expect(losingHeroes(there, ['hj_char_p1'])).toEqual([{ profile: { id: 'p1', name: 'A' }, slots: { char: { name: 'tam' }, npcs: [{ id: 1 }] } }]);
    expect(losingHeroes(there, ['hj_profiles']).map(h => h.slots.char.name)).toEqual(['B']);
    expect(losingHeroes(there, [])).toEqual([]);
  });

  it('zmiana zapisana w trakcie pobierania nie cofa sie do starszej wersji z chmury', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'stare' }));
    setSyncedRev('hj_char_p1', 'r1');
    getDocsMock.mockImplementation(async () => {
      const seen = cloud([{ id: 'hj_char_p1', data: { value: { n: 'z PC' }, rev: 'r2' } }]);
      save('hj_char_p1', { n: 'nowe' });
      await cloudSave('uid1', 'hj_char_p1', { n: 'nowe' });
      return seen;
    });
    await syncNow('uid1');
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'nowe' });
  });

  it('pelna pamiec urzadzenia nie zatrzymuje startu i zostawia poprzednia wersje', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'stare' }));
    setSyncedRev('hj_char_p1', 'r1');
    getDocsMock.mockResolvedValue(cloud([{ id: 'hj_char_p1', data: { value: { n: 'duze' }, rev: 'r2' } }]));
    const full = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota'); });
    const r = await syncNow('uid1');
    full.mockRestore();
    expect([r.error, r.pulled]).toEqual(['quota', []]);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'stare' });
    expect(getSyncedRev('hj_char_p1')).toBe('r1');
  });

  it('dane bohatera spoza listy czekaja, az pojawi sie na liscie, i wtedy przychodza w calosci', async () => {
    localStorage.setItem('hj_profiles', '[{"id":"p1"}]');
    setSyncedRev('hj_profiles', 'r1');
    const char = { id: 'hj_char_p2', data: { value: { n: 'z PC' }, rev: 'c' } };
    getDocsMock.mockResolvedValue(cloud([char]));
    expect((await syncNow('uid1')).pulled).toEqual([]);
    setSyncedRev('hj_char_p2', 'c');   // starsza wersja aplikacji potrafila zostawic sam znacznik
    getDocsMock.mockResolvedValue(cloud([char, { id: 'hj_profiles', data: { value: [{ id: 'p1' }, { id: 'p2' }], rev: 'r2' } }]));
    expect((await syncNow('uid1')).pulled).toEqual(['hj_profiles', 'hj_char_p2']);
  });

  it('ponowny zapis tej samej tresci nie udaje zmiany', () => {
    localStorage.setItem('hj_profiles', '[{"id":"p1"}]');
    save('hj_profiles', [{ id: 'p1' }]);
    expect(isDirty('hj_profiles')).toBe(false);
    save('hj_profiles', [{ id: 'p1', level: 2 }]);
    expect(isDirty('hj_profiles')).toBe(true);
  });

  it('gdy zapis sie nie uda, klucz zostaje brudny i NIE jest nadpisany z chmury', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'lokalne' }));
    setSyncedRev('hj_char_p1', 'r1');
    markDirty('hj_char_p1');
    setDocMock.mockRejectedValue(new Error('Missing or insufficient permissions.'));
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'z chmury' }, rev: 'r2' } },
    ]));
    const r = await syncNow('uid1');
    expect(r.error).toBe('Missing or insufficient permissions.');
    expect(isDirty('hj_char_p1')).toBe(true);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'lokalne' });
  });

  it('raportuje doslownie blad odczytu i niczego nie zmienia', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'lokalne' }));
    getDocsMock.mockRejectedValue(new Error('Missing or insufficient permissions.'));
    const r = await syncNow('uid1');
    expect(r.error).toBe('Missing or insufficient permissions.');
    expect(setDocMock).not.toHaveBeenCalled();
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'lokalne' });
  });

  it('nie pobiera dokumentow legacy bez rev', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 'lokalne' }));
    setSyncedRev('hj_char_p1', 'r1');
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 'legacy' }, updatedAt: 1 } },
    ]));
    const r = await syncNow('uid1');
    expect(r.pulled).toEqual([]);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'lokalne' });
  });

  it('pomija znaczniki — do chmury ida tylko klucze danych', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 1 }));
    localStorage.setItem('hj_profiles', JSON.stringify([{ id: 'p1' }]));
    markDirty('hj_char_p1'); markDirty('hj_profiles');
    setSyncedRev('hj_char_p1', 'r0');
    localStorage.setItem('hj_ts_hj_char_p1', '123');
    await syncNow('uid1');
    expect(pushedKeys()).toEqual(['hj_char_p1', 'hj_profiles']);
  });

  it('bez internetu nie rusza niczego i nie czeka', async () => {
    const spy = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    save('hj_char_p1', { n: 'lokalne' });
    const r = await syncNow('uid1');
    spy.mockRestore();
    expect(r).toEqual({ pushed: [], pulled: [], keptLocal: [], offline: true });
    expect(getDocsMock).not.toHaveBeenCalled();
    expect(isDirty('hj_char_p1')).toBe(true);
  });

  it('gdy odczyt nie odpowiada, konczy po czasie', async () => {
    getDocsMock.mockReturnValue(new Promise(() => {}));
    const r = await syncNow('uid1', 20);
    expect(r.offline).toBe(true);
    expect(r.error).toBeUndefined();
  });

  it('gdy zapis nie zostaje potwierdzony, konczy po czasie, a zmiana zostaje do wyslania', async () => {
    /* Regresja: setDoc bez polaczenia nigdy sie nie konczy, wiec aplikacja
       zatrzymywala sie na ekranie ladowania. */
    save('hj_char_p1', { n: 'lokalne' });
    setSyncedRev('hj_char_p1', 'r1');
    getDocsMock.mockResolvedValue(cloud([{ id: 'hj_char_p1', data: { value: { n: 'z chmury' }, rev: 'r2' } }]));
    setDocMock.mockReturnValue(new Promise(() => {}));
    const r = await syncNow('uid1', 20);
    expect(r.offline).toBe(true);
    expect(r.pushed).toEqual([]);
    expect(isDirty('hj_char_p1')).toBe(true);
    expect(JSON.parse(localStorage.getItem('hj_char_p1'))).toEqual({ n: 'lokalne' });
  });

  it('spozniony zapis nie uznaje nowszej zmiany za wyslana', async () => {
    let done; setDocMock.mockReturnValue(new Promise(r => { done = r; }));
    save('hj_char_p1', { n: 1 });
    const p = cloudSave('uid1', 'hj_char_p1', { n: 1 });
    save('hj_char_p1', { n: 2 });
    done(); await p;
    expect(isDirty('hj_char_p1')).toBe(true);
  });

  it('nic do zrobienia = pusty wynik', async () => {
    localStorage.setItem('hj_char_p1', JSON.stringify({ n: 1 }));
    setSyncedRev('hj_char_p1', 'r1');
    getDocsMock.mockResolvedValue(cloud([
      { id: 'hj_char_p1', data: { value: { n: 1 }, rev: 'r1' } },
    ]));
    const r = await syncNow('uid1');
    expect(r).toEqual({ pushed: [], pulled: [], keptLocal: [] });
  });
});
