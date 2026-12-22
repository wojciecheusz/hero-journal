import { canonTag, hasTag } from '../utils/tags';
import { today } from '../constants/gameConstants';
import { SKILL_CATS_ENUM, ITEM_TYPES_ENUM, LOC_TYPES_ENUM, FACTION_TYPES_ENUM, FACTION_RANKS_ENUM, SPELL_LEVELS_ENUM, SPELL_SCHOOLS_ENUM, DAMAGE_TYPES_ENUM } from '../constants/enums';
import { RECHARGE } from '../utils/items';

const REL = ['hostile', 'ally', 'neutral', 'unknown', 'dead'];
const opt = (values, labels) => values.map(v => [v, labels[v] ?? v]);

/* Nowy, pusty wpis — te same pola co w poprzednim interfejsie */
export const BLANK = {
  inventory: () => ({ name: '', type: 'general', qty: '1', damage: '', damageType: '', modifier: '', charges: '', effect: '', note: '', tags: [], equipped: false, pinned: false }),
  skills: () => ({ name: '', category: 'skill', description: '', level: 0, tags: [], pinned: false, inUse: false }),
  spells: () => ({ name: '', level: 'cantrip', school: 'evocation', castingTime: '', zakres: '', duration: '', components: '', description: '', notes: '', tags: [], pinned: false, inUse: false }),
  npcs: () => ({ name: '', role: '', relation: 'unknown', affiliation: '', metAt: '', connections: '', notes: '', tags: [], pinned: false }),
  locations: () => ({ name: '', type: 'settlement', notes: '', tags: [], pinned: false }),
  factions: () => ({ name: '', type: 'guild', rank: 'unknown', leader: '', headquarters: '', goal: '', notes: '', tags: [], pinned: false }),
  quests: () => ({ name: '', description: '', reward: '', status: 'active', kroks: [] }),
  sessions: () => ({ title: '', date: today(), notes: '' }),
};
export const NAME_KEY = kind => (kind === 'sessions' ? 'title' : 'name');

/* Pola okna edycji. type: text | long | choice | number | toggle | tags | uses | goals | date | image */
export function fieldsOf(kind, v, T, X) {
  const L = T.LABELS, N = T.NPCS, F = T.FACTIONS, S = T.SPELLS;
  const name = { key: NAME_KEY(kind), label: kind === 'sessions' ? T.SESSIONS.title : T.LIST.name, type: 'text', required: kind !== 'sessions' };
  const tags = { key: 'tags', label: X.tags, type: 'tags' };
  const image = { key: 'image', label: X.edit_.engraving, type: 'image' };
  const uses = { key: 'uses', label: X.charges, type: 'uses', options: opt(RECHARGE, T.USES.rechargeOpt) };
  const fields = {
    inventory: () => [name, { key: 'type', label: T.LIST.type, type: 'choice', options: opt(ITEM_TYPES_ENUM, L.itemType) },
      { key: 'qty', label: X.qty, type: 'number', min: 0, str: true }, { key: 'equipped', label: X.equipped, type: 'toggle' },
      ...(v.type === 'weapon' ? [{ key: 'modifier', label: X.bonus, type: 'number', min: -20, max: 30, signed: true, str: true }, { key: 'damage', label: X.damage, type: 'text', ph: '1k8+4' }, { key: 'damageType', label: X.dmgType, type: 'choice', options: [['', '—'], ...opt(DAMAGE_TYPES_ENUM, L.damageType)] }] : []),
      { key: 'effect', label: X.effect, type: 'long' }, { key: 'note', label: X.desc, type: 'long', main: true }, uses, { key: 'charges', label: T.USES.chargesNote, type: 'text' }, tags, image],
    skills: () => [name, { key: 'category', label: T.LIST.category, type: 'choice', options: opt(SKILL_CATS_ENUM, L.skillCat) },
      { key: 'inUse', label: X.usedInCombat, type: 'toggle' }, { key: 'level', label: T.SKILLS.masteryLevel, type: 'number', min: 0, max: 20 }, { key: 'description', label: X.desc, type: 'long', main: true }, uses, tags, image],
    spells: () => [name, { key: 'level', label: S.level, type: 'choice', options: opt(SPELL_LEVELS_ENUM, L.spellLevel) }, { key: 'school', label: S.school, type: 'choice', options: opt(SPELL_SCHOOLS_ENUM, L.spellSchool) },
      { key: 'inUse', label: X.prepared, type: 'toggle' }, { key: 'castingTime', label: S.castingTime, type: 'text', ph: S.castingTimePh }, { key: 'zakres', label: S.range, type: 'text', ph: S.rangePh }, { key: 'duration', label: S.duration, type: 'text', ph: S.durationPh },
      { key: 'components', label: X.components, type: 'text' }, { key: 'description', label: X.desc, type: 'long', main: true }, { key: 'notes', label: X.higher, type: 'long' }, uses, tags, image],
    npcs: () => [name, { key: 'role', label: N.role, type: 'text' }, { key: 'relation', label: T.LIST.relation, type: 'choice', options: opt(REL, X.relOne) }, { key: 'affiliation', label: N.affiliation, type: 'text', suggest: 'factions' },
      { key: 'metAt', label: N.metAt, type: 'text', suggest: 'locations' }, { key: 'connections', label: X.connections, type: 'text' }, { key: 'notes', label: X.desc, type: 'long', main: true }, tags, image],
    locations: () => [name, { key: 'type', label: T.LIST.type, type: 'choice', options: opt(LOC_TYPES_ENUM, L.locType) }, { key: 'notes', label: X.desc, type: 'long', main: true }, tags, image],
    factions: () => [name, { key: 'type', label: T.LIST.type, type: 'choice', options: opt(FACTION_TYPES_ENUM, L.factionType) }, { key: 'rank', label: T.LIST.rank, type: 'choice', options: opt(FACTION_RANKS_ENUM, L.factionRank) },
      { key: 'leader', label: F.leader, type: 'text', suggest: 'npcs' }, { key: 'headquarters', label: F.headquarters, type: 'text', suggest: 'locations' }, { key: 'goal', label: F.goal, type: 'text' }, { key: 'notes', label: X.desc, type: 'long', main: true }, tags, image],
    quests: () => [name, { key: 'status', label: T.QUESTS.status, type: 'choice', options: opt(['active', 'completed', 'failed'], L.questStatus) }, { key: 'reward', label: T.QUESTS.rewardLabel, type: 'text' }, { key: 'description', label: X.desc, type: 'long', main: true }, { key: 'kroks', label: X.goals, type: 'goals' }, image],
    sessions: () => [name, { key: 'date', label: X.edit_.date, type: 'date' }, { key: 'notes', label: T.LIST.notes, type: 'long', main: true }, image],
    sheet: () => {
      const C = T.CHAR;
      const p = (key, label) => ({ key, label, type: 'long' });
      return [{ ...p('backstory', C.backstory), main: true }, p('personalNotes', C.personalNotes), p('traits.personality', C.persTraits), p('traits.ideals', C.ideals), p('traits.bonds', C.bonds), p('traits.flaws', C.flaws),
        p('proficiencies.weapons', C.weapons), p('proficiencies.armor', C.armor), p('proficiencies.languages', C.languages), p('proficiencies.tools', C.tools), image];
    },
  };
  return fields[kind]();
}

/* Tekst wpisany w pole „Nowy tag” albo „Treść celu”, ale jeszcze nie dodany,
   liczy się jak dodany: „Zapisz” nie może go zgubić. */
export function withPending(v, pend) {
  const out = { ...v };
  const tag = canonTag((pend.tags || '').trim().toLowerCase());
  if (tag && !hasTag(v.tags || [], tag)) out.tags = [...(v.tags || []), tag];
  const goal = (pend.kroks || '').trim();
  if (goal) out.kroks = [...(v.kroks || []), { id: pend.goalId, text: goal, done: false }];
  return out;
}

export const same = (a, b) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '');

/* Szkic pamięta też wartości, od których zaczęła się edycja. Jeśli wpis zmienił
   się w międzyczasie, te pola czekają na decyzję zamiast nadpisać nowsze dane. */
export const packDraft = (base, changed) => ({ v: 2, d: changed, b: Object.fromEntries(Object.keys(changed).map(k => [k, base[k] ?? null])) });
export function openDraft(raw, base, isNew) {
  if (!raw || typeof raw !== 'object') return { apply: null, conflict: null };
  if (raw.v !== 2 || !raw.d) return { apply: raw, conflict: null };
  const apply = {}, conflict = {};
  Object.entries(raw.d).forEach(([k, x]) => {
    if (isNew || same(raw.b?.[k], base[k])) apply[k] = x;
    else if (!same(x, base[k])) conflict[k] = x;
  });
  return { apply: Object.keys(apply).length ? apply : null, conflict: Object.keys(conflict).length ? conflict : null };
}

/* Podsumowanie pola na liście po lewej */
export function fieldValue(f, v, X) {
  const val = v[f.key];
  switch (f.type) {
    case 'long': return val ? X.edit_.chars(val.length) : X.edit_.empty;
    case 'choice': return f.options.find(o => o[0] === (val ?? ''))?.[1] || '—';
    case 'toggle': return val ? X.edit_.on : X.edit_.off;
    case 'tags': return val?.length ? String(val.length) : X.edit_.empty;
    case 'uses': return parseInt(val?.max) > 0 ? `${parseInt(val.max) - (parseInt(val.used) || 0)} / ${val.max}` : X.edit_.empty;
    case 'goals': return val?.length ? `${val.filter(k => k.done).length} / ${val.length}` : X.edit_.empty;
    default: return String(val ?? '').trim() || X.edit_.empty;
  }
}

/* Pola zagnieżdżone karty postaci: "traits.ideals" ↔ char.traits.ideals */
export const flatSheet = (char, fields) => Object.fromEntries([['name', char.name], ...fields.map(f => {
  const [a, b] = f.key.split('.');
  return [f.key, b ? char[a]?.[b] ?? '' : char[a]];
})]);
