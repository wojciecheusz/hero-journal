/* Pomocnik walki: tura bohatera i koncentracja. Stan jest chwilowy, więc zostaje
   na urządzeniu (klucz spoza „hj_", bez chmury) i nie dotyka karty postaci. */
export const NO_FIGHT = { round: 0, used: {}, conc: null, byHand: false };
export const ACTIONS = ['action', 'bonus', 'reaction'];

const key = pid => `hjfight:${pid}`;
export function readFight(pid) {
  try { const f = JSON.parse(localStorage.getItem(key(pid))); return f && typeof f === 'object' ? { round: parseInt(f.round) || 0, used: f.used || {}, conc: f.conc || null, byHand: !!f.byHand } : NO_FIGHT; } catch { return NO_FIGHT; }
}
export function writeFight(pid, f) { try { localStorage.setItem(key(pid), JSON.stringify(f)); } catch { /* brak miejsca lub tryb prywatny */ } }

/* Początek własnej tury odnawia akcję, akcję dodatkową i reakcję */
export const nextTurn = f => ({ ...f, round: f.round + 1, used: {} });
export const endFight = f => ({ ...f, round: 0, used: {} });
export const toggleUsed = (f, k) => ({ ...f, used: { ...f.used, [k]: !f.used[k] } });

export const isConcentration = spell => /koncentr|concentr/i.test(`${spell.duration || ''}`);
/* Stany, w których nie da się utrzymać koncentracji */
export const HELPLESS = ['incapacitated', 'paralyzed', 'petrified', 'stunned', 'unconscious'];
/* Wpływ stanów na własny rzut (zasady z 2014, tak jak poziomy wyczerpania w aplikacji).
   kind: 'attack', 'check' albo 'save:STR'. Zwraca powody ułatwienia, utrudnienia i pewnej porażki. */
const DIS = { attack: ['blinded', 'frightened', 'poisoned', 'prone', 'restrained'], check: ['frightened', 'poisoned'], 'save:DEX': ['restrained'] };
const ADV = { attack: ['invisible'] };
const FAILS = ['paralyzed', 'petrified', 'stunned', 'unconscious'];
export function rollEffect(kind = '', conditions = {}) {
  const on = list => (list || []).filter(k => conditions?.[k]);
  const tired = parseInt(conditions?.exhaustion) || 0;
  const dis = on(DIS[kind]);
  if (kind && tired >= (kind === 'check' ? 1 : 3)) dis.push('exhaustion');
  return { adv: on(ADV[kind]), dis, fail: kind === 'save:STR' || kind === 'save:DEX' ? on(FAILS) : [] };
}
/* Ułatwienie i utrudnienie znoszą się, niezależnie od liczby źródeł */
export function mixMode(manual, { adv, dis }) {
  const a = manual > 0 || adv.length > 0, d = manual < 0 || dis.length > 0;
  return a === d ? 0 : a ? 1 : -1;
}
/* ST testu po obrażeniach: połowa obrażeń, najmniej 10 */
export const concentrationDc = damage => Math.max(10, Math.floor(damage / 2));
