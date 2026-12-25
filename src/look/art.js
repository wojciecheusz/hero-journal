import { normalize } from '../utils/search';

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
   Rysuje je scripts/pixelart/sceny.py; motyw bez pliku pokazuje rycinę. */
const pixels = import.meta.glob('./pixel/*.png', { eager: true, query: '?url&no-inline', import: 'default' });
export const pixelUrls = id => (pixels[`./pixel/${id}-mroczne.png`] ? ['mroczne', 'manuskrypt', 'gwiazdy'].map(s => pixels[`./pixel/${id}-${s}.png`]) : null);

/* Znaki frakcji istnieją tylko w pixel arcie, dobiera je rodzaj frakcji */
const EMBLEMS = { order: { id: 'zakon', emblem: true }, guild: { id: 'gildia', emblem: true } };
export const emblemFor = (kind, entry) => (kind === 'factions' && entry?.image !== 'none' && EMBLEMS[entry?.type]) || null;

export const ART_KINDS = ['person', 'place', 'item', 'event'];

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

const byId = new Map(ENGRAVINGS.map(e => [e.id, e]));
const unique = Object.fromEntries(Object.entries(UNIQUE).map(([kind, map]) =>
  [kind, new Map(Object.entries(map).map(([name, id]) => [normalize(name).trim(), id]))]));

export const engraving = id => byId.get(id) || null;
export const artUrl = (art, variant) => url((variant && art[variant]) || art.file);
export const decor = name => url(name);

/* Rycina wpisu: wybór gracza → rycina unikalna → brak */
export function artFor(kind, entry) {
  if (!entry) return null;
  if (entry.image === 'none') return null;
  if (entry.image && byId.has(entry.image)) return byId.get(entry.image);
  const name = normalize(entry.name || entry.title || '').trim(), map = unique[kind];
  const id = map?.get(name) || (name && [...(map || [])].find(([k]) => k.endsWith('*') && name.startsWith(k.slice(0, -1)))?.[1]);
  return id ? byId.get(id) : null;
}

/* Rycina unikalna należy do wpisu, nie do jego nazwy: po zmianie nazwy
   zapisuje się na stałe w polu `image` (chyba że nowa nazwa ma własną). */
export function keepArt(kind, before, after) {
  if (after.image !== undefined || (before.name ?? before.title) === (after.name ?? after.title)) return after;
  const own = artFor(kind, { ...before, image: undefined });
  return own && !artFor(kind, after) ? { ...after, image: own.id } : after;
}

export const ART_KIND_FOR = { npcs: 'person', factions: 'person', locations: 'place', inventory: 'item', skills: 'event', spells: 'event', sessions: 'event', quests: 'event', char: 'person' };
