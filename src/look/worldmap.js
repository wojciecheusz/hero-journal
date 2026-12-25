/* Mapa powiązań: frakcje z członkami wokół, reszta postaci osobno, a między nimi wątki.
   Czyste funkcje: dane wejściowe i szerokość dają zawsze ten sam układ. */
import { plainText } from '../utils/markdown';
import { splitByLinks } from '../utils/entityLinks';

const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
const idOf = (kind, e) => `${kind}/${e.id}`;

/** @returns {{groups: Array<{hub, members}>, free: Array, edges: Array<{a, b, strong}>}} */
export function worldGraph(data, matcher) {
  const find = {};
  ['npcs', 'factions'].forEach(k => (data[k] || []).forEach(e => { find[`${k}/${clean(e.name)}`] = { key: idOf(k, e), kind: k, entry: e }; }));
  const linked = text => splitByLinks(plainText(text || ''), matcher).filter(p => p.entity).map(p => find[`${p.entity.tab}/${clean(p.entity.name)}`]).filter(Boolean);
  const edges = new Map();
  const join = (a, b, strong) => {
    if (a === b) return;
    const k = a < b ? `${a}|${b}` : `${b}|${a}`, was = edges.get(k);
    if (!was || (strong && !was.strong)) edges.set(k, { a, b, strong });
  };
  const home = new Map();
  (data.npcs || []).forEach(e => {
    const me = idOf('npcs', e);
    [['affiliation', true], ['connections', true], ['role', true], ['notes', false]].forEach(([f, strong]) => linked(e[f]).forEach(t => {
      join(me, t.key, strong);
      if (strong && t.kind === 'factions' && f !== 'connections' && !home.has(me)) home.set(me, t.key);
    }));
  });
  (data.factions || []).forEach(e => {
    const me = idOf('factions', e);
    linked(e.leader).forEach(t => { join(me, t.key, true); if (t.kind === 'npcs' && !home.has(t.key)) home.set(t.key, me); });
    [e.goal, e.notes].forEach(x => linked(x).forEach(t => join(me, t.key, false)));
  });
  const npcs = (data.npcs || []).map(entry => ({ key: idOf('npcs', entry), kind: 'npcs', entry }));
  const groups = (data.factions || []).map(entry => { const key = idOf('factions', entry); return { hub: { key, kind: 'factions', entry }, members: npcs.filter(n => home.get(n.key) === key) }; })
    .sort((a, b) => b.members.length - a.members.length);
  return { groups, free: npcs.filter(n => !home.has(n.key)), edges: [...edges.values()] };
}

const NODE = 118, LABEL = 62;   // szerokość podpisu i miejsce pod znakiem
/** Pozycje środków znaków dla danej szerokości: { pos: {key: [x, y]}, height, freeY } */
export function mapLayout({ groups, free }, width) {
  const cols = Math.min(Math.max(1, groups.length), width >= 900 ? 3 : 2), cw = width / cols, pos = {};
  let y = 0;
  for (let i = 0; i < groups.length; i += cols) {
    const row = groups.slice(i, i + cols).map(g => {
      const n = g.members.length, rx = Math.min(cw / 2 - NODE / 2 - 2, 168), ry = n < 3 ? 0 : n === 3 ? 128 : Math.max(152, n * 19);
      /* Dwie osoby stoją po bokach, więcej tworzy wieniec od góry */
      const at = g.members.map((_, k) => { const a = n < 3 ? Math.PI * (1 - k) : -Math.PI / 2 + (2 * Math.PI * k) / n; return [rx * Math.cos(a), ry * Math.sin(a)]; });
      const ys = [0, ...at.map(p => p[1])];
      /* W ciasnym wieńcu podpisy są węższe, żeby sąsiedzi u dołu na siebie nie wchodzili */
      const w = n > 7 ? Math.max(84, Math.min(114, Math.floor(2 * rx * Math.sin(Math.PI / n)) - 6)) : 114;
      return { g, at, w, up: -Math.min(...ys), down: Math.max(...ys) };
    });
    const up = Math.max(...row.map(r => r.up)), down = Math.max(...row.map(r => r.down)), cy = y + 34 + up;
    row.forEach((r, c) => {
      const cx = cw * (c + 0.5);
      pos[r.g.hub.key] = [cx, cy];
      r.g.members.forEach((m, k) => { pos[m.key] = [cx + r.at[k][0], cy + r.at[k][1], r.w]; });
    });
    y = cy + down + 24 + LABEL;
  }
  const freeY = y, per = Math.max(1, Math.floor(width / NODE)), step = width / per;
  if (free.length) y += 52;
  free.forEach((m, k) => { pos[m.key] = [step * ((k % per) + 0.5), y + 24 + Math.floor(k / per) * 104]; });
  return { pos, freeY, height: y + (free.length ? Math.ceil(free.length / per) * 104 : 0) };
}
