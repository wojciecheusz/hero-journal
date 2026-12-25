import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import Icon from '../shared/icons';
import { rowOf } from './model';
import { Sheet } from './Panels';
import { mapLayout, worldGraph } from './worldmap';

/* Mapa powiązań: dotknięcie znaku pokazuje jego wątki, drugi przycisk otwiera wpis */
export default function MapView({ T, X, data, matcher, onOpen, onClose }) {
  const M = X.map, box = useRef(null);
  const [width, setWidth] = useState(0);
  const [sel, setSel] = useState(null);
  const graph = useMemo(() => worldGraph(data, matcher), [data, matcher]);
  const { pos, freeY, height } = useMemo(() => mapLayout(graph, width || 800), [graph, width]);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  const nodes = [...graph.groups.flatMap(g => [{ ...g.hub, hub: true }, ...g.members]), ...graph.free];
  const mine = sel ? graph.edges.filter(e => e.a === sel || e.b === sel) : [];
  const near = new Set(mine.flatMap(e => [e.a, e.b]));
  const cur = nodes.find(n => n.key === sel), row = cur && rowOf(cur.kind, cur.entry, T);
  const line = (a, b) => `M${pos[a][0]} ${pos[a][1]}L${pos[b][0]} ${pos[b][1]}`;
  return (
    <Sheet title={M.title} onClose={onClose} X={X} className="full lk-mapp">
      <div className={`lk-map${sel ? ' pick' : ''}`} ref={box} style={{ height }} onClick={() => setSel(null)}>
        {width > 0 && <>
          <svg width={width} height={height} aria-hidden="true">
            {graph.groups.map(g => g.members.map(m => <path key={m.key} className="own" d={line(g.hub.key, m.key)}/>))}
            {mine.map(e => <path key={`${e.a}${e.b}`} className={e.strong ? 'hot' : 'hot soft'} d={line(e.a, e.b)}/>)}
          </svg>
          {graph.free.length > 0 && <h3 className="lk-h" style={{ top: freeY }}><span>{M.free} {graph.free.length}</span><i/></h3>}
          {nodes.map(n => { const r = rowOf(n.kind, n.entry, T); return (
            <button key={n.key} className={`t-${r.tone}${n.hub ? ' hub' : ''}${n.key === sel ? ' on' : near.has(n.key) ? ' near' : ''}`} style={{ left: pos[n.key][0], top: pos[n.key][1], '--w': `${pos[n.key][2] || 114}px` }} aria-pressed={n.key === sel} onClick={e => { e.stopPropagation(); setSel(n.key === sel ? null : n.key); }}>
              <i><Icon name={r.icon} size={n.hub ? 28 : 21} color="currentColor"/></i><b>{r.name}</b></button>); })}
        </>}
      </div>
      <footer className="lk-mapf">{cur ? <><span className={`t-${row.tone}`}><Icon name={row.icon} size={26} color="currentColor"/></span><div><b>{row.name}</b><small>{[row.sub, M.links(mine.length)].filter(Boolean).join('. ')}</small></div><button className="lk-btn main" onClick={() => onOpen(cur.kind, cur.entry)}>{M.open}</button></> : <p className="lk-note">{nodes.length ? M.hint : M.empty}</p>}</footer>
    </Sheet>
  );
}
