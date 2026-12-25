/* Pomocnik walki: tura bohatera i koncentracja. Stan jest chwilowy, więc zostaje
   na urządzeniu (klucz spoza „hj_", bez chmury) i nie dotyka karty postaci. */
export const NO_FIGHT = { round: 0, used: {}, conc: null };
export const ACTIONS = ['action', 'bonus', 'reaction'];

const key = pid => `hjfight:${pid}`;
export function readFight(pid) {
  try { const f = JSON.parse(localStorage.getItem(key(pid))); return f && typeof f === 'object' ? { round: parseInt(f.round) || 0, used: f.used || {}, conc: f.conc || null } : NO_FIGHT; } catch { return NO_FIGHT; }
}
export function writeFight(pid, f) { try { localStorage.setItem(key(pid), JSON.stringify(f)); } catch { /* brak miejsca lub tryb prywatny */ } }

/* Początek własnej tury odnawia akcję, akcję dodatkową i reakcję */
export const nextTurn = f => ({ ...f, round: f.round + 1, used: {} });
export const endFight = f => ({ ...f, round: 0, used: {} });
export const toggleUsed = (f, k) => ({ ...f, used: { ...f.used, [k]: !f.used[k] } });

export const isConcentration = spell => /koncentr|concentr/i.test(`${spell.duration || ''}`);
/* Stany, w których nie da się utrzymać koncentracji */
export const HELPLESS = ['incapacitated', 'paralyzed', 'petrified', 'stunned', 'unconscious'];
/* ST testu po obrażeniach: połowa obrażeń, najmniej 10 */
export const concentrationDc = damage => Math.max(10, Math.floor(damage / 2));
