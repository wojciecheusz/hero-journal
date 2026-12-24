/* Czyste funkcje panelu „Podręczne": szybka notatka i szukanie wszędzie */
import { plainText } from '../utils/markdown';
import { normalize } from '../utils/search';
import { searchIn, textFields } from './model';

/* ── Szybka notatka ───────────────────────────────────────────── */
const dayNo = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5 : null; };

/* Wpis z dziś albo z wczoraj (sesja po północy) przyjmuje dopiski; starszy nie,
   wtedy notatka zaczyna nowy wpis. Najnowszy wpis jest w zapisie pierwszy. */
export function noteTarget(sessions, today) {
  const s = sessions[0], d = dayNo(s?.date);
  return d != null && dayNo(today) - d >= 0 && dayNo(today) - d <= 1 ? s.id : null;
}
export const appendNote = (notes, text) => [String(notes || '').trimEnd(), text.trim()].filter(Boolean).join('\n\n');

/* Cofnięcie dopisku zdejmuje tylko ten dopisek, nawet gdy po nim coś doszło */
export function withoutNote(notes, text) {
  const n = String(notes || ''), t = text.trim(), i = n.lastIndexOf(t);
  if (!t || i < 0) return n;
  return [n.slice(0, i).trimEnd(), n.slice(i + t.length).trimStart()].filter(Boolean).join('\n\n');
}

/* ── Szukanie we wszystkich działach ──────────────────────────── */
export const KINDS = ['npcs', 'locations', 'factions', 'quests', 'sessions', 'inventory', 'skills', 'spells'];
const titleOf = e => String(e.name ?? e.title ?? '');

/* Fragment tekstu wokół pierwszego trafienia, żeby było widać, skąd wynik */
export function snippetOf(kind, e, q) {
  const word = normalize(q).trim().split(/\s+/).sort((a, b) => b.length - a.length)[0];
  if (!word) return '';
  const texts = [...textFields(kind).filter(f => f !== 'name' && f !== 'title').map(f => e[f]), ...(e.kroks || []).map(k => k.text)];
  for (const raw of texts) {
    const text = plainText(String(raw ?? '')).replace(/\s+/g, ' ').trim();
    const at = text ? [...text].map(c => normalize(c) || ' ').join('').indexOf(word) : -1;
    if (at < 0) continue;
    const from = at > 34 ? text.indexOf(' ', at - 30) + 1 : 0;
    return `${from ? '…' : ''}${text.slice(from, from + 90).trim()}${text.length > from + 90 ? '…' : ''}`;
  }
  return '';
}

/* Wyniki pogrupowane działami: najpierw trafienia w nazwę, potem w treść.
   Bez zapytania pokazuje przypięte, bo to one są potrzebne pod ręką. */
export function searchAll(data, q) {
  const words = normalize(q).trim().split(/\s+/).filter(Boolean);
  return KINDS.map(kind => {
    const list = data[kind] || [];
    if (!words.length) return { kind, items: list.filter(e => e.pinned).map(entry => ({ entry, snippet: '' })) };
    const inName = e => { const n = normalize(titleOf(e)); return words.every(w => n.includes(w)); };
    const items = searchIn(kind, list, q).map(entry => ({ entry, name: inName(entry) })).sort((a, b) => b.name - a.name)
      .map(({ entry, name }) => ({ entry, snippet: name ? '' : snippetOf(kind, entry, q) }));
    return { kind, items };
  }).filter(g => g.items.length);
}
