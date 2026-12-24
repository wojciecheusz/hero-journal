/* Nazwy własne z notatek i opisów, które nie mają jeszcze swojego wpisu.
   Nic nie zapisuje: tylko podpowiada, gracz decyduje. */
import { plainText } from '../utils/markdown';
import { splitByLinks } from '../utils/entityLinks';
import { textFields } from './model';

const ENDINGS = ['iego', 'iemu', 'owie', 'owi', 'ego', 'emu', 'ami', 'ach', 'iej', 'iem', 'ych', 'ich', 'imi', 'ymi', 'ej', 'em', 'ie', 'om', 'ów', 'ym', 'im', 'ia', 'ią', 'ię', 'iu', 'io', 'ii', 'a', 'ą', 'e', 'ę', 'i', 'o', 'u', 'y'];
/* Słowa pisane wielką literą, które same nie nazywają nikogo ani niczego */
const COMMON = new Set(['pan', 'pani', 'bóg', 'śmierć', 'śmierci', 'elf', 'mistrz', 'król', 'królowa', 'gildia', 'miasto', 'mieście', 'dolina', 'kampania', 'twierdza', 'zakon', 'cytadela', 'świątynia', 'karczma', 'the', 'and', 'session', 'sesja', 'xp', 'hp', 'pd', 'pż', 'kp', 'ac', 'dm', 'mg', 'npc', 'nie', 'tak', 'ale', 'jak', 'gdy', 'pod', 'oby', 'role']);
const NAME = /(?<=[\p{Ll}\p{N},;:]\s|["„”(])\p{Lu}[\p{Ll}'’]{2,}(?:\s\p{Lu}[\p{Ll}'’]{2,}){0,3}/gu;

export function stem(word) {
  const w = word.toLowerCase().replace(/['’]/g, '');
  const e = ENDINGS.find(x => w.endsWith(x) && w.length - x.length >= 3);
  return e ? w.slice(0, -e.length) : w;
}
const stems = name => name.split(/\s+/).map(stem);
const COMMON_STEMS = new Set([...COMMON].map(stem));

/* Najlepsza forma do pokazania: mianownik da się poznać po gołym rdzeniu albo końcówce -a */
function bestForm(forms) {
  const list = [...forms.entries()].sort((a, b) => b[1] - a[1]);
  const nominative = f => f.split(/\s+/).every(w => { const l = w.toLowerCase(), s = stem(w); return l === s || l === `${s}a`; });
  return (list.find(([f]) => nominative(f)) || list[0])[0];
}

const SOURCES = ['sessions', 'npcs', 'locations', 'factions', 'quests'];

/**
 * @returns {Array<{key, name, count, places: Array<{kind, entry, text}>}>} najczęstsze najpierw
 */
export function unknownNames(data, matcher, skip = []) {
  const known = new Set([data.char?.name, ...SOURCES.flatMap(k => (data[k] || []).map(e => (k === 'sessions' ? '' : e.name))), ...['inventory', 'skills', 'spells'].flatMap(k => (data[k] || []).map(e => e.name))]
    .filter(Boolean).flatMap(stems));
  const skipped = new Set(skip), found = new Map();
  SOURCES.forEach(kind => (data[kind] || []).forEach(entry => {
    const own = [entry.title && kind === 'sessions' ? entry.title : '', ...textFields(kind).filter(f => !['name', 'title', 'date'].includes(f)).map(f => entry[f])];
    own.filter(Boolean).forEach(raw => splitByLinks(plainText(String(raw)), matcher).forEach((part, i, all) => {
      if (typeof part !== 'string') return;
      /* Kawałek po linku nie zaczyna zdania, więc dostaje małą literę przed sobą */
      const lead = i > 0 ? 'x' : '';
      for (const m of (lead + part).matchAll(NAME)) {
        const st = stems(m[0]);
        /* Pospolite słowo albo kawałek nazwy, która ma już wpis */
        if (st.every(s => known.has(s) || COMMON_STEMS.has(s))) continue;
        const key = st.join(' ');
        if (skipped.has(key)) continue;
        if (!found.has(key)) found.set(key, { key, forms: new Map(), places: new Map(), count: 0 });
        const g = found.get(key);
        g.forms.set(m[0], (g.forms.get(m[0]) || 0) + 1);
        g.count += 1;
        const pk = `${kind}/${entry.id}`;
        if (!g.places.has(pk)) g.places.set(pk, { kind, entry, text: around(all, i, m.index - lead.length, m[0].length) });
      }
    }));
  }));
  const list = [...found.values()].map(g => ({ key: g.key, name: bestForm(g.forms), count: g.count, places: [...g.places.values()] }));
  /* Pojedyncza wzmianka jednego słowa to zwykle przypadek; dwa słowa to już nazwa */
  const strong = list.filter(g => g.places.length > 1 || g.count > 1 || g.key.includes(' '));
  /* „Twierdza Kairn" znika, gdy samo „Kairn" pada częściej */
  const inside = (a, b) => a !== b && b.places.length > a.places.length && ` ${a.key} `.includes(` ${b.key} `);
  return strong.filter(g => !strong.some(o => inside(g, o))).sort((a, b) => b.places.length - a.places.length || b.count - a.count || a.name.localeCompare(b.name));
}

function around(parts, i, at, len) {
  const before = parts.slice(0, i).map(p => p.text ?? p).join(''), text = before + parts.slice(i).map(p => p.text ?? p).join('');
  const a = before.length + at, from = a > 46 ? text.indexOf(' ', a - 42) + 1 : 0, to = a + len + 60;
  return `${from ? '…' : ''}${text.slice(from, to).replace(/\s+/g, ' ').trim()}${to < text.length ? '…' : ''}`;
}

/* Pominięte nazwy zostają na urządzeniu (klucz spoza „hj_", więc bez chmury) */
const key = pid => `hjskip:${pid}`;
export const readSkipped = pid => { try { const l = JSON.parse(localStorage.getItem(key(pid))); return Array.isArray(l) ? l : []; } catch { return []; } };
export const writeSkipped = (pid, l) => { try { localStorage.setItem(key(pid), JSON.stringify(l)); } catch { /* brak miejsca lub tryb prywatny */ } return l; };
