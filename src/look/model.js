/* Czyste funkcje nowego interfejsu: podział na sekcje, wiersze list,
   treść kart i powiązania. Bez Reacta, więc łatwo je testować. */
import {
  REL_ICONS, FACTION_TYPE_ICONS, LOC_TYPE_ICONS, ITEM_ICONS,
  SKILL_CAT_ICONS, SPELL_SCHOOL_ICONS, SPELL_LEVELS,
} from '../constants/gameConstants';
import { matchesSearch } from '../utils/search';
import { plainText } from '../utils/markdown';
import { splitByLinks, sessionsMentioning } from '../utils/entityLinks';
import { abilityMod } from '../utils/character';
import { hasCharges, chargesLeft, isConsumable, qtyOf } from '../utils/items';
import { hasTag } from '../utils/tags';
import { numMod } from '../utils/math';

export const GROUPS = {
  equipment: ['inventory', 'skills', 'spells'],
  world: ['npcs', 'locations', 'factions'],
  quests: ['quests'],
  sessions: ['sessions'],
  character: ['character'],
};
export const NAV = ['character', 'equipment', 'world', 'sessions', 'quests'];
export const navOf = tab => NAV.find(g => GROUPS[g].includes(tab)) || 'character';

export const REL_TONE = { ally: 'good', neutral: 'gold', hostile: 'bad', unknown: 'dim', dead: 'dim' };
export const RANK_TONE = { ally: 'good', member: 'good', officer: 'good', leader: 'good', neutral: 'gold', enemy: 'bad', unknown: 'dim' };
export const QUEST_TONE = { active: 'gold', completed: 'good', failed: 'bad' };

const titleOf = e => (e?.name ?? e?.title ?? '').trim();
const firstLine = text => plainText(text || '').split(/ — |\. |\n/)[0].trim();
const short = (text, n) => (text.length > n ? `${text.slice(0, n - 1).trimEnd()}…` : text);
export const isBlank = v => !String(v ?? '').trim() || /^\?+$/.test(String(v).trim());

/* ── Wiersz listy ─────────────────────────────────────────────── */
export function itemStat(it) {
  if (it.type === 'weapon' && it.damage) {
    const mod = it.modifier !== '' && it.modifier != null ? numMod(parseInt(it.modifier) || 0) : null;
    return [mod, it.damage].filter(Boolean).join(' / ');
  }
  if (it.type === 'armor' || it.type === 'shield') {
    const m = /(?:AC|KP)\s*:?\s*\+?\d+/i.exec(`${it.effect || ''} ${it.note || ''}`);
    if (m) return m[0].toUpperCase();
  }
  return '';
}
export const diceOf = text => /\*\*(\d+[dk]\d+[^*]{0,12})\*\*/i.exec(text || '')?.[1]?.trim() || '';

export function rowOf(kind, e, T) {
  const L = T.LABELS;
  const base = { id: e.id, name: titleOf(e) || '—', sub: '', right: '', tone: 'gold', icon: 'diamond', pinned: !!e.pinned };
  switch (kind) {
    case 'inventory': {
      const type = L.itemType[e.type] || L.itemType.general;
      const q = qtyOf(e);
      return { ...base, icon: ITEM_ICONS[e.type] || 'package', sub: type, on: !!e.equipped, right: itemStat(e),
        qty: q > 1 || (isConsumable(e) && q !== 1) ? q : 0, uses: hasCharges(e) ? [chargesLeft(e), parseInt(e.uses.max)] : null,
        tone: e.type === 'weapon' ? 'bad' : e.equipped ? 'gold' : 'dim' };
    }
    case 'skills':
      return { ...base, icon: SKILL_CAT_ICONS[e.category] || 'target', sub: short(firstLine(e.description), 60) || L.skillCat[e.category] || '',
        on: !!e.inUse, right: diceOf(e.description), uses: hasCharges(e) ? [chargesLeft(e), parseInt(e.uses.max)] : null, tone: e.inUse ? 'gold' : 'dim' };
    case 'spells':
      return { ...base, icon: SPELL_SCHOOL_ICONS[e.school] || 'sparkle', sub: [L.spellSchool[e.school], e.castingTime, e.zakres].filter(Boolean).join(', '),
        on: !!e.inUse, uses: hasCharges(e) ? [chargesLeft(e), parseInt(e.uses.max)] : null, tone: 'blue' };
    case 'npcs':
      return { ...base, icon: REL_ICONS[e.relation] || 'unknown', tone: REL_TONE[e.relation] || 'dim',
        sub: !isBlank(e.role) ? e.role : !isBlank(e.affiliation) ? e.affiliation : T.REL_LABELS[e.relation] || '' };
    case 'locations':
      return { ...base, icon: LOC_TYPE_ICONS[e.type] || 'diamond', sub: L.locType[e.type] || '' };
    case 'factions':
      return { ...base, icon: FACTION_TYPE_ICONS[e.type] || 'flag', tone: RANK_TONE[e.rank] || 'dim',
        sub: [L.factionType[e.type], L.factionRank[e.rank]].filter(Boolean).join(', ') };
    case 'quests': {
      const [done, total] = questProgress(e);
      return { ...base, icon: e.status === 'failed' ? 'skull' : e.status === 'completed' ? 'medal' : 'quest', tone: QUEST_TONE[e.status] || 'gold',
        sub: e.reward ? `${T.QUESTS.rewardLabel}: ${e.reward}` : L.questStatus[e.status], steps: total ? [done, total] : null };
    }
    default: return base;
  }
}
/* Długa nazwa obok liczb broni łamałaby się po jednym słowie, więc liczby idą pod nazwę */
export const statBelow = r => !!r.right && String(r.right).length > 6 && r.name.length + String(r.right).length > 26;

export function questProgress(q) {
  const k = q.kroks || [];
  return [k.filter(x => x.done).length, k.length];
}

/* ── Sekcje list ──────────────────────────────────────────────── */
export function sectionsOf(kind, list, T, X) {
  const pinned = list.filter(e => e.pinned);
  const rest = list.filter(e => !e.pinned);
  const out = [];
  const push = (key, title, items, tone) => { if (items.length) out.push({ key, title, items, tone }); };
  push('pinned', X.pinned, pinned);
  if (kind === 'inventory') {
    push('w', T.INVENTORY.sectionWeapons, rest.filter(i => i.type === 'weapon'));
    push('a', T.INVENTORY.sectionArmor, rest.filter(i => i.type === 'armor' || i.type === 'shield'));
    push('m', T.INVENTORY.sectionMisc, rest.filter(i => !['weapon', 'armor', 'shield'].includes(i.type)));
  } else if (kind === 'skills') {
    push('r', T.SKILLS.sectionRacial, rest.filter(s => s.category === 'racial_feature'));
    push('s', T.SKILLS.sectionClass, rest.filter(s => s.category !== 'racial_feature' && s.category !== 'feat'));
    push('f', T.SKILLS.sectionFeats, rest.filter(s => s.category === 'feat'));
  } else if (kind === 'spells') {
    SPELL_LEVELS.forEach(lv => push(lv, T.LABELS.spellLevel[lv], rest.filter(s => (s.level || 'cantrip') === lv)));
  } else if (kind === 'npcs') {
    ['hostile', 'ally', 'neutral', 'unknown', 'dead'].forEach(r => push(r, X.rel[r], rest.filter(n => (T.REL_LABELS[n.relation] ? n.relation : 'unknown') === r)));
  } else if (kind === 'locations') {
    const types = Object.keys(T.LABELS.locType);
    types.forEach(t => push(t, T.LABELS.locType[t], rest.filter(l => (types.includes(l.type) ? l.type : 'other') === t)));
  } else if (kind === 'factions') {
    [['enemy', ['enemy']], ['ally', ['ally', 'member', 'officer', 'leader']], ['neutral', ['neutral']], ['unknown', ['unknown']]].forEach(([k, ranks]) =>
      push(k, X.rank[k], rest.filter(f => ranks.includes(T.LABELS.factionRank[f.rank] ? f.rank : 'unknown'))));
  } else if (kind === 'quests') {
    ['active', 'completed', 'failed'].forEach(s => push(s, T.LABELS.questStatus[s], rest.filter(q => (T.LABELS.questStatus[q.status] ? q.status : 'active') === s)));
  }
  return out;
}

/* ── Szukanie i filtry ────────────────────────────────────────── */
const FIELDS = {
  inventory: ['name', 'effect', 'note', 'charges', 'damage'], skills: ['name', 'description'], spells: ['name', 'description', 'notes'],
  npcs: ['name', 'role', 'affiliation', 'metAt', 'connections', 'notes'], locations: ['name', 'notes'],
  factions: ['name', 'leader', 'headquarters', 'goal', 'notes'], quests: ['name', 'description', 'reward'], sessions: ['title', 'notes', 'date'],
};
export const textFields = kind => FIELDS[kind] || [];
export const searchIn = (kind, list, q) => (q.trim()
  ? list.filter(e => matchesSearch(q, [...FIELDS[kind].map(f => e[f]), ...(e.tags || []), ...(e.kroks || []).map(k => k.text)])) : list);

export function filterGroups(kind, list, T, X) {
  const L = T.LABELS;
  const opts = (key, labels, of = e => e[key]) => Object.entries(labels)
    .map(([v, label]) => ({ v: `${key}:${v}`, label, n: list.filter(e => of(e) === v).length })).filter(o => o.n);
  const groups = [];
  const add = (title, options) => { if (options.length > 1) groups.push({ title, options }); };
  if (kind === 'inventory') { add(T.LIST.type, opts('type', L.itemType)); add(X.state, opts('equipped', { 1: T.INVENTORY.equipped, 0: T.INVENTORY.inBag }, e => (e.equipped ? '1' : '0'))); }
  if (kind === 'skills') { add(T.LIST.category, opts('category', L.skillCat)); add(X.state, opts('inUse', { 1: X.inCombat, 0: X.notInCombat }, e => (e.inUse ? '1' : '0'))); }
  if (kind === 'spells') { add(T.LIST.level, opts('level', L.spellLevel)); add(T.LIST.school, opts('school', L.spellSchool)); }
  if (kind === 'npcs') add(T.LIST.relation, opts('relation', T.REL_LABELS));
  if (kind === 'locations') add(T.LIST.type, opts('type', L.locType));
  if (kind === 'factions') { add(T.LIST.type, opts('type', L.factionType)); add(T.LIST.rank, opts('rank', L.factionRank)); }
  const tags = [...new Set(list.flatMap(e => e.tags || []))].sort((a, b) => a.localeCompare(b));
  if (tags.length) groups.push({ title: T.LIST.tags, options: tags.map(t => ({ v: `tag:${t}`, label: t, tag: true, n: list.filter(e => hasTag(e.tags, t)).length })) });
  return groups;
}
/* W obrębie grupy „albo", między grupami „i" */
export function applyFilters(list, filters) {
  if (!filters?.length) return list;
  const by = {};
  filters.forEach(f => { const i = f.indexOf(':'); (by[f.slice(0, i)] ||= []).push(f.slice(i + 1)); });
  return list.filter(e => Object.entries(by).every(([key, vals]) => {
    if (key === 'tag') return vals.some(v => hasTag(e.tags, v));
    if (key === 'equipped' || key === 'inUse') return vals.includes(e[key] ? '1' : '0');
    return vals.includes(e[key]);
  }));
}

/* ── Powiązania ───────────────────────────────────────────────── */
const linksIn = (text, matcher) => splitByLinks(text || '', matcher).filter(p => p.entity).map(p => p.entity);
const LINK_FIELDS = {
  npcs: [['affiliation', 'faction'], ['connections', 'linked'], ['metAt', 'met'], ['role', 'inText'], ['notes', 'inText']],
  locations: [['notes', 'inText']],
  factions: [['leader', 'leader'], ['headquarters', 'hq'], ['goal', 'inText'], ['notes', 'inText']],
  inventory: [['effect', 'inText'], ['note', 'inText'], ['charges', 'inText'], ['name', 'inText']],
  skills: [['description', 'inText']], spells: [['description', 'inText'], ['notes', 'inText']],
  quests: [['reward', 'reward'], ['description', 'inText'], ['kroks', 'goal']],
  sessions: [['title', 'inText'], ['notes', 'inText']],
};
const fieldText = (e, f) => (f === 'kroks' ? (e.kroks || []).map(k => k.text).join('\n') : e[f]);

export function entityMeta(node, data, T) {
  const e = (data[node.tab] || []).find(x => titleOf(x).replace(/\s+/g, ' ') === node.name.replace(/\s+/g, ' ')) || (data[node.tab] || []).find(x => titleOf(x) === node.name);
  return e ? { ...rowOf(node.tab, e, T), entry: e } : { icon: 'diamond', tone: 'gold', sub: '' };
}

export function relationsOf(kind, entry, data, matcher, T, X) {
  const name = titleOf(entry);
  const out = new Map();
  const add = (tab, target, label) => {
    if (!target || (tab === kind && target === name)) return;
    const key = `${tab}/${target}`;
    if (!out.has(key)) out.set(key, { key, tab, name: target, label });
  };
  const self = e => e.tab === kind && e.name === name;
  if (matcher) {
    (LINK_FIELDS[kind] || []).forEach(([f, label]) => linksIn(fieldText(entry, f), matcher).forEach(l => {
      let lab = label;
      if (label === 'faction' && l.tab === 'factions') {
        const fac = data.factions.find(x => x.name === l.name);
        if (fac && linksIn(fac.leader, matcher).some(self)) lab = 'leaderOf';
      } else if (label === 'faction') lab = 'linked';
      add(l.tab, l.name, X.link[lab]);
    }));
    /* Wpisy, które wspominają o tym wpisie */
    ['factions', 'npcs', 'locations', 'quests', 'inventory', 'skills'].forEach(tab => (data[tab] || []).forEach(e => {
      for (const [f, label] of LINK_FIELDS[tab]) {
        if (f === 'name' || !fieldText(e, f)) continue;
        if (!linksIn(fieldText(e, f), matcher).some(self)) continue;
        const lab = label === 'faction' ? 'member' : label === 'leader' ? 'leaderOf' : label === 'hq' ? 'hqOf' : label === 'met' ? 'metHere' : label === 'goal' || label === 'reward' ? 'quest' : label === 'linked' ? 'linked' : 'mentions';
        add(tab, titleOf(e), X.link[lab]);
        break;
      }
    }));
  }
  const nodes = [...out.values()].map(n => ({ ...entityMeta(n, data, T), key: n.key, tab: n.tab, name: n.name, label: n.label }));
  const sess = kind === 'sessions' ? [] : sessionsMentioning(data.sessions, matcher, { tab: kind, name })
    .map(s => ({ key: `s/${s.id}`, tab: 'sessions', id: s.id, name: titleOf(s) || `#${s.number}`, label: X.link.session, icon: 'book-open', tone: 'blue', session: s }));
  return { nodes: [...nodes, ...sess], sessions: sess.map(s => s.session) };
}

/* ── Kronika ──────────────────────────────────────────────────── */
/* Zapis trzyma sesje od najnowszej; na osi idą od najstarszej. Numer z zapisu
   jest używany, gdy numeracja jest spójna, inaczej liczy się miejsce na liście. */
export function chronicleOf(sessions) {
  const n = sessions.length;
  const nums = sessions.map(s => parseInt(s.number));
  const ok = nums.every((x, i) => x > 0 && (i === 0 || x < nums[i - 1]));
  return sessions.map((s, i) => ({ ...rowSession(s), n: ok ? nums[i] : n - i, session: s })).reverse();
}
const rowSession = s => ({ id: s.id, title: titleOf(s), date: s.date || '', snippet: plainText(s.notes || '').replace(/ — /g, ' ') });

export function monthsOf(items, lang, X) {
  const out = [];
  [...items].reverse().forEach(it => {
    const m = /^(\d{4})-(\d{2})/.exec(it.date);
    const key = m ? m[0] : 'none';
    let g = out.find(x => x.key === key);
    if (!g) {
      const title = m ? new Date(+m[1], +m[2] - 1, 1).toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { month: 'long', year: 'numeric' }) : X.noDate;
      out.push(g = { key, title: title[0].toUpperCase() + title.slice(1), items: [] });
    }
    g.items.push(it);
  });
  return out;
}

/* Okno 7 sesji wokół wybranej; `start` to indeks pierwszej widocznej */
export const WINDOW = 7;
export const windowStart = (index, total) => Math.max(0, Math.min(Math.max(0, total - WINDOW), index - Math.floor(WINDOW / 2)));

/* ── Bohater ──────────────────────────────────────────────────── */
export const profState = (char, set, key) => (char[`${set}Exp`]?.[key] ? 'exp' : char[set === 'skill' ? 'skills' : 'savingThrows']?.[key] ? 'prof' : 'none');

export function heroNumbers(char, pb) {
  const mod = k => abilityMod(char.stats?.[k]);
  const val = (attr, st) => mod(attr) + (st === 'exp' ? 2 * pb : st === 'prof' ? pb : 0);
  const over = (v, auto) => (v === undefined || v === null || v === '' || isNaN(parseInt(v)) ? auto : parseInt(v));
  const spell = mod(char.spellcastingAbility || 'INT');
  const perc = profState(char, 'skill', 'perception');
  const auto = { initiative: mod('DEX'), perception: 10 + val('WIS', perc), dc: 8 + pb + spell, attack: pb + spell };
  return {
    mod, val, over, auto,
    initiative: over(char.initiativeBonus, auto.initiative),
    perception: over(char.passivePerceptionOverride, auto.perception),
    dc: over(char.skillDCOverride, auto.dc),
    attack: over(char.spellAttackOverride, auto.attack),
  };
}
export const nextProf = { none: 'prof', prof: 'exp', exp: 'none' };

/* Zapis stanu biegłości; zmiana kasuje ręcznie wpisaną wartość */
export function withProf(char, set, key, state) {
  const base = set === 'skill' ? 'skills' : 'savingThrows';
  const flip = (obj, on) => { const o = { ...(obj || {}) }; if (on) o[key] = true; else delete o[key]; return o; };
  return {
    ...char,
    [base]: flip(char[base], state !== 'none'),
    [`${set}Exp`]: flip(char[`${set}Exp`], state === 'exp'),
    [`${set}Override`]: flip(char[`${set}Override`], false),
  };
}
export function withOverride(char, set, key, value) {
  const o = { ...(char[`${set}Override`] || {}) };
  if (value == null) delete o[key]; else o[key] = value;
  return { ...char, [`${set}Override`]: o };
}

/* ── Walka ────────────────────────────────────────────────────── */
export function combatLists(data) {
  return {
    attacks: [...data.inventory.filter(i => i.equipped && i.type === 'weapon').map(entry => ({ kind: 'inventory', entry })),
      ...data.spells.filter(s => s.inUse).map(entry => ({ kind: 'spells', entry }))],
    abilities: data.skills.filter(s => s.inUse).map(entry => ({ kind: 'skills', entry })),
    ready: data.inventory.filter(i => i.equipped && i.type !== 'weapon').map(entry => ({ kind: 'inventory', entry })),
  };
}

/* Czy wpis ma przycisk „Użyj" i ile użyć zostało (null = brak przycisku) */
export function usesLeft(kind, e, char) {
  if (hasCharges(e)) return chargesLeft(e);
  if (kind === 'inventory' && isConsumable(e)) return qtyOf(e);
  if (kind === 'spells' && e.level && e.level !== 'cantrip') {
    const s = char.spellSlots?.[e.level];
    if (parseInt(s?.max) > 0) return Math.max(0, parseInt(s.max) - (parseInt(s.used) || 0));
  }
  return null;
}
