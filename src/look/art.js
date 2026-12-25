import { normalize } from '../utils/search';
import SHEET from './pixel/zestaw.json';
import { GENERICS } from './zestaw';
import { guessId } from './guess';

/* ── Biblioteka rycin ─────────────────────────────────────────────
   Jak dodać rycinę po sesji:
   1. plik WebP (rysunek na przezroczystym tle, 640×800) do src/look/art/,
   2. wiersz w ENGRAVINGS (id, rodzaj, nazwy, plik, ruch),
   3. jeśli rycina należy do konkretnego wpisu — wiersz w UNIQUE.
   Kolor kreski nadaje CSS (maska), więc jeden plik pasuje do każdego stylu.
   Wpis może mieć własny wybór w polu `image` (id ryciny albo "none"). */

const files = import.meta.glob('./art/*.webp', { eager: true, query: '?url', import: 'default' });
const url = name => files[`./art/${name}.webp`];

/* Pixel art: te same motywy z siatki 64×80, osobne barwy dla każdego stylu.
   Rysuje je scripts/pixelart/zestaw.py; motyw bez pliku pokazuje rycinę.
   Grafiki uniwersalne (zestaw.js) leżą razem w jednym arkuszu na styl. */
const pixels = import.meta.glob('./pixel/*.png', { eager: true, query: '?url&no-inline', import: 'default' });
const STYLES = ['mroczne', 'manuskrypt', 'gwiazdy'];
export const pixelUrls = id => (pixels[`./pixel/${id}-mroczne.png`] ? STYLES.map(s => pixels[`./pixel/${id}-${s}.png`]) : null);
export const pixelDecor = name => pixels[`./pixel/${name}.png`];
export const SHEETS = pixelUrls('zestaw');
/* Pole arkusza ma 66×82 punkty: 64×80 rysunku i powielony brzeg */
export function sheetPos(id) {
  const i = SHEET.ids.indexOf(id), W = SHEET.cols * 66, H = SHEET.rows * 82, x = (i % SHEET.cols) * 66 + 1, y = Math.floor(i / SHEET.cols) * 82 + 1;
  return { '--bs': `${W / .64}% ${H / .8}%`, '--bp': `${100 * x / (W - 64)}% ${100 * y / (H - 80)}%` };
}

export const artKinds = pixel => (pixel ? ['person', 'place', 'item', 'event', 'emblem'] : ['person', 'place', 'item', 'event']);

export const ENGRAVINGS = [
  { id: 'rapier',   kind: 'item',   pl: 'Rapier',         en: 'Rapier',         file: 'rapier-wysoki', shape: 'tall', move: 'candle' },
  { id: 'kot',      kind: 'item',   pl: 'Figurka kota',   en: 'Cat figurine',   file: 'kot',      move: 'candle' },
  { id: 'karczma',  kind: 'place',  pl: 'Karczma',        en: 'Tavern',         file: 'karczma',  move: 'windows', lights: [[36, 66, 13, 12], [59, 60, 11, 12]] },
  { id: 'turndorf', kind: 'place',  pl: 'Miasto z wieżą', en: 'Town with a tower', file: 'turndorf', move: 'windows', lights: [[46.8, 46.2, 13, 12], [43.6, 60, 12, 11], [52.5, 86.3, 10, 8]] },
  { id: 'dab',      kind: 'event',  pl: 'Echo dębu',      en: 'Echo of the oak', file: 'dab',     move: 'sparks', wide: 'dab-szeroki' },
  { id: 'alistair', kind: 'person', pl: 'Alistair',       en: 'Alistair',       file: 'alistair', move: 'calm' },
  { id: 'elara',    kind: 'person', pl: 'Elara Vein',     en: 'Elara Vein',     file: 'elara',    move: 'calm' },
  { id: 'malakor',  kind: 'person', pl: 'Malakor',        en: 'Malakor',        file: 'malakor',  move: 'calm' },
  { id: 'khoro',    kind: 'person', pl: 'Khoro',          en: 'Khoro',          file: 'khoro',    move: 'calm' },
];

/* Ryciny przygotowane dla konkretnych wpisów; „*” na końcu = nazwa zaczyna się od */
const UNIQUE = {
  char:      { 'Khoro': 'khoro' },
  npcs:      { 'Malakor': 'malakor', 'Elara Vein': 'elara', 'Alistair': 'alistair' },
  locations: { 'Turndorf': 'turndorf', 'Karczma*': 'karczma' },
  inventory: { 'Rapier Ranienia': 'rapier', 'Drewniana figurka kota od Vaxiana': 'kot' },
  sessions:  { 'Echo białego dębu': 'dab' },
};

const byId = new Map(ENGRAVINGS.map(e => [e.id, e])), generic = new Map(GENERICS.map(e => [e.id, e])), PIXEL_ALL = [...ENGRAVINGS, ...GENERICS];
const unique = Object.fromEntries(Object.entries(UNIQUE).map(([kind, map]) =>
  [kind, new Map(Object.entries(map).map(([name, id]) => [normalize(name).trim(), id]))]));

export const library = pixel => (pixel ? PIXEL_ALL : ENGRAVINGS);
export const picture = (id, pixel) => byId.get(id) || (pixel && generic.get(id)) || null;
export const artUrl = (art, variant) => url((variant && art[variant]) || art.file);
export const decor = name => url(name);

/* Grafika wpisu: wybór gracza → rycina unikalna → w pixel arcie uniwersalna → brak.
   Grafika uniwersalna wybrana ręcznie nie zmienia trybu rycin. */
export function artFor(kind, entry, pixel = false) {
  if (!entry) return null;
  if (entry.image === 'none') return null;
  const own = entry.image && picture(entry.image, pixel);
  if (own) return own;
  const name = normalize(entry.name || entry.title || '').trim(), map = unique[kind];
  const id = map?.get(name) || (name && [...(map || [])].find(([k]) => k.endsWith('*') && name.startsWith(k.slice(0, -1)))?.[1]);
  return id ? byId.get(id) : pixel ? picture(guessId(kind, entry), true) : null;
}

/* Rycina unikalna należy do wpisu, nie do jego nazwy: po zmianie nazwy
   zapisuje się na stałe w polu `image` (chyba że nowa nazwa ma własną). */
export function keepArt(kind, before, after) {
  if (after.image !== undefined || (before.name ?? before.title) === (after.name ?? after.title)) return after;
  const own = artFor(kind, { ...before, image: undefined });
  return own && !artFor(kind, after) ? { ...after, image: own.id } : after;
}

export const ART_KIND_FOR = { npcs: 'person', factions: 'emblem', locations: 'place', inventory: 'item', skills: 'emblem', spells: 'emblem', sessions: 'event', quests: 'event', char: 'person' };
