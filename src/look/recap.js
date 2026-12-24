/* „Ostatnio": co warto przypomnieć sobie przed sesją (tylko odczyt danych) */
import { splitByLinks } from '../utils/entityLinks';
import { plainText } from '../utils/markdown';
import { chargesLeft, hasCharges } from '../utils/items';
import { questProgress, usesLeft } from './model';

/* Trzy ostatnie wpisy; rozwinięty jest najnowszy, który ma notatki */
export function lastSessions(sessions, n = 3) {
  const list = sessions.slice(0, n);
  return { list, open: (list.find(s => (s.notes || '').trim()) || list[0])?.id ?? null };
}

/* Kto i co pojawia się w tych wpisach, w kolejności od najnowszego */
export function castOf(list, data, matcher) {
  const seen = new Set(), out = [];
  const names = s => splitByLinks(plainText(`${s.title || ''}\n${s.notes || ''}`), matcher).filter(p => p.entity).map(p => p.entity);
  list.forEach(s => names(s).forEach(l => {
    const entry = (data[l.tab] || []).find(e => (e.name || '').trim() === l.name.trim()), k = `${l.tab}/${l.name}`;
    if (!entry || seen.has(k) || !['npcs', 'locations', 'factions'].includes(l.tab)) return;
    seen.add(k); out.push({ kind: l.tab, entry });
  }));
  return out;
}

export const openQuests = quests => quests.filter(q => q.status === 'active')
  .map(entry => ({ entry, next: (entry.kroks || []).find(k => !k.done)?.text || '', progress: questProgress(entry) }));

/* Rzeczy z ładunkami i komórki, które nie są pełne */
export function spent(data, char) {
  const items = ['inventory', 'skills', 'spells'].flatMap(kind => (data[kind] || []).filter(e => hasCharges(e) && chargesLeft(e) < parseInt(e.uses.max))
    .map(e => ({ kind, entry: e, name: e.name, left: usesLeft(kind, e, char), max: parseInt(e.uses.max) })));
  const slots = Object.entries(char.spellSlots || {}).filter(([, s]) => parseInt(s?.max) > 0 && parseInt(s.used) > 0)
    .map(([lv, s]) => ({ lv, left: Math.max(0, parseInt(s.max) - parseInt(s.used)), max: parseInt(s.max) }));
  return { items, slots };
}
