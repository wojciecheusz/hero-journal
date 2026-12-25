/* „Ostatnio": co warto przypomnieć sobie przed sesją (tylko odczyt danych) */
import { splitByLinks } from '../utils/entityLinks';
import { plainText } from '../utils/markdown';
import { chargesLeft, hasCharges } from '../utils/items';
import { questProgress, usesLeft } from './model';
import { fieldsOf } from './schema';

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

/* Pytania z opisu; kwestie w cudzysłowie to dialog, nie zagadka */
export function questionsIn(text) {
  const plain = plainText(String(text || '')).replace(/[„"”“][^„"”“]*\?[^„"”“]*["”“]/g, '. ');
  return (plain.match(/[^.!?…·—]*\?+/g) || []).map(q => `${q.replace(/[\s(?]+$/, '').replace(/\s+/g, ' ').trim()}?`).filter(q => q.replace(/[^\p{L}]/gu, '').length > 5);
}

/* „Do ustalenia": pola ze znakiem zapytania i pytania z notatek. Najpierw to,
   co było na ostatnich sesjach. Nic nie zapisuje: wpis znika sam po uzupełnieniu. */
export function toLearn(data, T, X, recent = []) {
  const near = new Set(recent.map(e => e.id)), out = [];
  ['npcs', 'locations', 'factions', 'quests', 'sessions'].forEach(kind => (data[kind] || []).forEach(entry => {
    if (kind === 'quests' && entry.status !== 'active') return;
    const F = fieldsOf(kind, entry, T, X);
    const fields = F.filter(f => f.type === 'text' && f.key !== 'title' && String(entry[f.key] ?? '').includes('?')).map(f => f.label);
    const asks = F.filter(f => f.type === 'long').flatMap(f => questionsIn(entry[f.key]));
    if (fields.length || asks.length) out.push({ kind, entry, fields, asks, near: near.has(entry.id) });
  }));
  return out.sort((a, b) => b.near - a.near || (b.asks.length > 0) - (a.asks.length > 0));
}

/* Rzeczy z ładunkami i komórki, które nie są pełne */
export function spent(data, char) {
  const items = ['inventory', 'skills', 'spells'].flatMap(kind => (data[kind] || []).filter(e => hasCharges(e) && chargesLeft(e) < parseInt(e.uses.max))
    .map(e => ({ kind, entry: e, name: e.name, left: usesLeft(kind, e, char), max: parseInt(e.uses.max) })));
  const slots = Object.entries(char.spellSlots || {}).filter(([, s]) => parseInt(s?.max) > 0 && parseInt(s.used) > 0)
    .map(([lv, s]) => ({ lv, left: Math.max(0, parseInt(s.max) - parseInt(s.used)), max: parseInt(s.max) }));
  return { items, slots };
}
