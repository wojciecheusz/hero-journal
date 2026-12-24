/* Kopie bohaterów robione same, raz dziennie, na tym urządzeniu (IndexedDB).
   Nie idą do chmury i niczego nie nadpisują: wczytanie tworzy nowego bohatera. */
import { exportProfileData } from './storage';

const DB = 'hj-backups', STORE = 'copies';
export const KEEP_DAYS = 14, KEEP_SAFETY = 10;

const open = () => new Promise((ok, no) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'key' });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
async function run(mode, fn) {
  const db = await open();
  try {
    return await new Promise((ok, no) => {
      const tx = db.transaction(STORE, mode), req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => ok(req?.result);
      tx.onerror = tx.onabort = () => no(tx.error);
    });
  } finally { db.close(); }
}

/* Które kopie bohatera są już zbędne: zostaje 14 dni i 10 ostatnich „przed" usunięciem */
export function staleKeys(copies) {
  const by = {};
  [...copies].sort((a, b) => b.at - a.at).forEach(c => { (by[`${c.pid}/${c.why === 'day'}`] ||= []).push(c); });
  return Object.values(by).flatMap(l => l.slice(l[0].why === 'day' ? KEEP_DAYS : KEEP_SAFETY)).map(c => c.key);
}
const LISTS = ['npcs', 'locations', 'factions', 'quests', 'sessions', 'inventory', 'skills', 'spells'];
const sizeOf = slots => LISTS.reduce((n, k) => n + (slots[k]?.length || 0), 0);

/* why: day (raz dziennie) | reset | delete. Treść czytana od razu, zanim ktoś ją wyczyści. */
export function saveBackup(profile, why = 'day', now = new Date()) {
  if (!profile?.id || typeof indexedDB === 'undefined') return Promise.resolve(false);
  const json = exportProfileData(profile.id, profile), { slots } = JSON.parse(json);
  if (!slots.char || (!sizeOf(slots) && !slots.char.name?.trim())) return Promise.resolve(false);
  const day = now.toLocaleDateString('sv-SE');
  const copy = { key: why === 'day' ? `${profile.id}/${day}` : `${profile.id}/${why}/${now.getTime()}`, pid: profile.id, why, day, at: now.getTime(), json,
    name: slots.char.name?.trim() || profile.name || '', level: profile.level || 1, entries: sizeOf(slots), sessions: slots.sessions?.length || 0 };
  return (async () => {
    /* Kopia dnia pokazuje stan sprzed zmian, więc druga tego samego dnia nic nie zmienia */
    if (why === 'day' && await run('readonly', s => s.get(copy.key))) return false;
    await run('readwrite', s => s.put(copy));
    const stale = staleKeys(await listBackups());
    if (stale.length) await run('readwrite', s => { stale.forEach(k => s.delete(k)); });
    return true;
  })().catch(() => false);
}
export const listBackups = async () => ((await run('readonly', s => s.getAll())) || []).sort((a, b) => b.at - a.at);

/* Dopisek w imieniu odróżnia wczytaną kopię od obecnego bohatera */
export function renamedCopy(json, suffix, finish = (old, next) => next) {
  const d = JSON.parse(json);
  const name = `${d.slots.char?.name?.trim() || d.profile.name} (${suffix})`;
  return JSON.stringify({ ...d, profile: { ...d.profile, name }, slots: { ...d.slots, char: finish(d.slots.char, { ...d.slots.char, name }) } });
}
