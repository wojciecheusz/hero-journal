/* Kości: czytanie zapisu „2k6+1k8+4" i rzut. Bez Reacta, rng podmieniany w testach. */
import { numMod } from '../utils/math';

const TERM = /([+-]?)(?:(\d*)[dk](\d+)|(\d+))/gi;
const MAX_DICE = 60;

/* Zapis → { dice: [{ n, sides, sign }], mod } albo null, gdy to nie jest rzut */
export function parseDice(raw) {
  const s = String(raw ?? '').replace(/[−–]/g, '-').replace(/\s+/g, '');
  if (!/^[+-]?(\d*[dk])?\d+([+-](\d*[dk])?\d+)*$/i.test(s)) return null;
  const dice = [];
  let mod = 0;
  for (const [, sg, n, sides, flat] of s.matchAll(TERM)) {
    const sign = sg === '-' ? -1 : 1;
    if (flat != null) mod += sign * parseInt(flat);
    else dice.push({ n: n === '' ? 1 : parseInt(n), sides: parseInt(sides), sign });
  }
  const total = dice.reduce((a, d) => a + d.n, 0);
  if (!dice.length || total < 1 || total > MAX_DICE || dice.some(d => d.n < 1 || d.sides < 2 || d.sides > 1000)) return null;
  return { dice, mod };
}
export const formatDice = ({ dice, mod }, lang = 'pl') => dice.map((d, i) => `${d.sign < 0 ? '−' : i ? '+' : ''}${d.n}${lang === 'pl' ? 'k' : 'd'}${d.sides}`).join('') + (mod ? numMod(mod).replace('-', '−') : '');

/* Rzuty zapisane w opisie („4D6 raz na turę"). k20 w opisie to zwykle test, nie obrażenia. */
export function diceIn(text, limit = 2) {
  const out = [], seen = new Set();
  for (const [m] of String(text || '').matchAll(/(?<![\p{L}\p{N}])\d+[dk]\d+(?![\p{L}\p{N}])(?:\s*[+-]\s*\d+(?:[dk]\d+)?(?![\p{L}\p{N}]))*/giu)) {
    const p = parseDice(m), key = p && formatDice(p);
    if (!p || p.dice.every(d => d.sides === 20) || seen.has(key)) continue;
    seen.add(key); out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

/* Trafienie krytyczne podwaja kości, nie premię */
export const crit = p => ({ ...p, dice: p.dice.map(d => ({ ...d, n: d.n * 2 })) });

export function random(sides) {
  const top = Math.floor(2 ** 32 / sides) * sides, box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= top);
  return (box[0] % sides) + 1;
}

export function rollDice(p, rng = random) {
  const groups = p.dice.map(d => ({ ...d, rolls: Array.from({ length: d.n }, () => rng(d.sides)) }));
  return { total: groups.reduce((a, g) => a + g.sign * g.rolls.reduce((x, y) => x + y, 0), 0) + p.mod, groups, mod: p.mod };
}
/* Test k20: mode 0 zwykły, 1 z ułatwieniem, -1 z utrudnieniem */
export function rollCheck(mod, mode = 0, rng = random) {
  const rolls = mode ? [rng(20), rng(20)] : [rng(20)];
  const kept = mode < 0 ? Math.min(...rolls) : Math.max(...rolls);
  return { total: kept + mod, kept, rolls, mod, mode, nat: kept === 20 ? 20 : kept === 1 ? 1 : 0 };
}

/* Dorzucenie kości do ręki: kolejna tej samej wielkości zwiększa jej liczbę */
export function addDie(pool, sides) {
  if (pool.dice.reduce((a, d) => a + d.n, 0) >= 30) return pool;
  const has = pool.dice.some(d => d.sides === sides);
  return { ...pool, dice: has ? pool.dice.map(d => (d.sides === sides ? { ...d, n: d.n + 1 } : d)) : [...pool.dice, { n: 1, sides, sign: 1 }].sort((a, b) => a.sides - b.sides) };
}

/* Wiersze „do rzucenia": bronie z premią i obrażeniami, reszta z rzutami z opisu */
export function rollables(lists, spellAttack) {
  const rows = [];
  [...lists.attacks, ...lists.abilities, ...lists.ready].forEach(({ kind, entry: e }) => {
    const weapon = kind === 'inventory' && e.type === 'weapon';
    const own = weapon ? parseDice(e.damage) : null;
    const rest = diceIn(kind === 'inventory' ? `${e.effect || ''}\n${e.note || ''}` : e.description, 2);
    const dice = [...(own ? [own] : []), ...rest].filter((d, i, a) => a.findIndex(x => formatDice(x) === formatDice(d)) === i).slice(0, 2);
    const hit = weapon ? (e.modifier !== '' && e.modifier != null ? parseInt(e.modifier) || 0 : null) : kind === 'spells' && dice.length ? spellAttack : null;
    if (dice.length || hit != null) rows.push({ key: `${kind}${e.id}`, kind, entry: e, hit, dice });
  });
  return rows;
}
