/* Kronika poza aplikacją: tekst do wiadomości i plik do czytania albo druku.
   Wychodzą tylko tytuły, daty i notatki wpisów, bez reszty karty. */
import { formatDay } from '../utils/dates';
import { parseMarkdown } from '../utils/markdown';
import { chronicleOf } from './model';

const flat = parts => parts.map(p => p.t).join('');

/* Akapity i listy zostają, znaczniki znikają (komunikatory ich nie rozumieją) */
export function messageText(notes) {
  return parseMarkdown(notes).map(b => (b.type === 'hr' ? '' : b.type === 'h' ? flat(b.content) : b.type === 'list' ? b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : '•'} ${flat(it)}`).join('\n') : b.lines.map(flat).join('\n'))).filter(Boolean).join('\n\n');
}
export function entryText(session, X, lang) {
  const head = [(session.title || '').trim() || X.session(session.number), session.date && formatDay(session.date, lang)].filter(Boolean).join(', ');
  return [head, messageText(session.notes || '')].filter(Boolean).join('\n\n');
}
/* Od najstarszego wpisu, żeby dało się czytać jak opowieść; puste wpisy odpadają */
const chapters = sessions => chronicleOf(sessions).map(c => c.session).filter(s => (s.notes || '').trim());
export const chronicleText = (sessions, X, lang) => chapters(sessions).map(s => entryText(s, X, lang)).join('\n\n* * *\n\n');

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inline = parts => parts.map(p => { let t = esc(p.t); if (p.i) t = `<em>${t}</em>`; if (p.b) t = `<strong>${t}</strong>`; return t; }).join('');
const html = notes => parseMarkdown(notes).map(b => (b.type === 'hr' ? '<hr>' : b.type === 'h' ? `<h3>${inline(b.content)}</h3>` : b.type === 'list' ? `<${b.ordered ? 'ol' : 'ul'}>${b.items.map(i => `<li>${inline(i)}</li>`).join('')}</${b.ordered ? 'ol' : 'ul'}>`
  : b.type === 'quote' ? `<blockquote>${b.lines.map(inline).join('<br>')}</blockquote>` : `<p>${b.lines.map(inline).join('<br>')}</p>`)).join('\n');

export function chronicleHtml(sessions, name, X, lang) {
  const list = chapters(sessions), title = X.share.book(name);
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>
body{margin:0;background:#efe6d0;color:#2a2018;font:19px/1.6 Georgia,"Times New Roman",serif}main{max-width:680px;margin:0 auto;padding:56px 28px 80px}
h1{font-size:44px;line-height:1.15;font-weight:400;margin:0 0 40px;padding-bottom:24px;border-bottom:3px double #9a2f22}h2{font-size:28px;font-weight:400;line-height:1.25;color:#9a2f22;margin:56px 0 4px}h3{font-size:21px;margin:1.4em 0 .3em}
time{display:block;font-style:italic;color:#6b5a46;margin-bottom:14px}p,ul,ol,blockquote{margin:0 0 .8em}blockquote{border-left:3px solid #c9a24b;padding-left:16px;font-style:italic}hr{border:0;border-top:1px solid #c9b78f;margin:1.6em 0}
@media print{body{background:none;font-size:12pt}main{max-width:none;padding:0}h2{break-after:avoid}p{orphans:3;widows:3}}
</style></head><body><main><h1>${esc(title)}</h1>
${list.map(s => `<section><h2>${esc((s.title || '').trim() || X.session(s.number))}</h2>${s.date ? `<time datetime="${esc(s.date)}">${esc(formatDay(s.date, lang))}</time>` : ''}\n${html(s.notes)}</section>`).join('\n')}
</main></body></html>`;
}

/* Systemowe okno „Udostępnij"; tam, gdzie go nie ma, tekst trafia do schowka, a plik na dysk.
   Zwraca: 'shared' | 'copied' | 'saved' | 'closed' | 'failed' */
const closed = e => e?.name === 'AbortError';
export async function shareText(title, text) {
  try { if (navigator.share) { await navigator.share({ title, text }); return 'shared'; } } catch (e) { if (closed(e)) return 'closed'; }
  try { await navigator.clipboard.writeText(text); return 'copied'; } catch { return 'failed'; }
}
export async function shareFile(name, content, type = 'text/html') {
  const file = new File([content], name, { type });
  try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return 'shared'; } } catch (e) { if (closed(e)) return 'closed'; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  return 'saved';
}
