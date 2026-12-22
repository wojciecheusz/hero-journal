import { formatDay } from '../utils/dates';

/* Wspólna logika trzech stylów: daty, suwak Kroniki, przejścia i strony powiązań */
export const shortDay = (iso, lang) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : formatDay(iso, lang);
};

/* Suwak po wszystkich sesjach; pod palcem przesuwa okno siedmiu wpisów */
export function useSlider(c, size) {
  const n = c.items.length, max = Math.max(0, n - size);
  const at = e => {
    const b = e.currentTarget.getBoundingClientRect();
    c.setStart(Math.round(((e.clientX - b.left) / b.width) * n - size / 2));
  };
  return {
    n, max, left: n ? (c.start / n) * 100 : 0, width: n ? (Math.min(size, n) / n) * 100 : 100,
    props: {
      role: 'slider', tabIndex: 0, 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': c.start, style: { touchAction: 'none' },
      onPointerDown: e => { e.currentTarget.setPointerCapture(e.pointerId); at(e); }, onPointerMove: e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) at(e); },
      onKeyDown: e => { if (e.key === 'ArrowLeft') c.setStart(c.start - 1); if (e.key === 'ArrowRight') c.setStart(c.start + 1); },
    },
  };
}
export const goNode = (v, n) => v.go(n.tab, n.name, n.id);
export const boxGo = (v, d) => (d.box?.tab ? () => v.go(d.box.tab, d.box.target || d.box.name) : undefined);
export const PAGE = 5;
export const relPageOf = v => { const all = v.detail.rel.nodes, pages = Math.max(1, Math.ceil(all.length / PAGE)), p = Math.min(v.relPage, pages - 1); return { nodes: all.slice(p * PAGE, p * PAGE + PAGE), p, pages, all, next: () => v.setRelPage((p + 1) % pages) }; };
