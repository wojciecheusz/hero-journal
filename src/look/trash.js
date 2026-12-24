/* Ostatnio usunięte wpisy: lista na urządzeniu (klucz spoza „hj_", więc bez chmury) */
const LIMIT = 100;
const key = pid => `hjtrash:${pid}`;
export const readTrash = pid => { try { const l = JSON.parse(localStorage.getItem(key(pid))); return Array.isArray(l) ? l.filter(t => t?.kind && t.entry) : []; } catch { return []; } };
const write = (pid, l) => { try { localStorage.setItem(key(pid), JSON.stringify(l)); } catch { /* brak miejsca lub tryb prywatny */ } return l; };
const same = (t, kind, id) => t.kind === kind && t.entry.id === id;

export const putTrash = (pid, kind, entry, at = Date.now()) => write(pid, [{ kind, entry, at }, ...readTrash(pid).filter(t => !same(t, kind, entry.id))].slice(0, LIMIT));
export const takeTrash = (pid, kind, id) => write(pid, readTrash(pid).filter(t => !same(t, kind, id)));

/* Sesje stoją od najnowszej, więc przywrócona wraca na swoje miejsce według numeru */
export function restoreInto(kind, list, entry) {
  if (list.some(e => e.id === entry.id)) return list;
  if (kind !== 'sessions') return [...list, entry];
  const n = parseInt(entry.number) || 0, at = list.findIndex(s => (parseInt(s.number) || 0) < n);
  return at < 0 ? [...list, entry] : [...list.slice(0, at), entry, ...list.slice(at)];
}
