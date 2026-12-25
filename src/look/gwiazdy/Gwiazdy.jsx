import { useState } from 'react';
import Engraving from '../Engraving';
import { NAV, statBelow } from '../model';
import { Ic, PinIcon, EditIcon, QuillIcon, HelpIcon, GearIcon, ProfRow, Search, FilterBtn, Texts, Tags, CardArt, NoCard } from '../parts';
import { shortDay, useSlider, goNode, boxGo, relPageOf } from '../partsLib';
import './gwiazdy.css';

const ICON = { character: 'sword', equipment: 'backpack', world: 'globe', sessions: 'book-open', quests: 'quest' };
const pt = (r, a, c = 280) => { const t = ((a - 90) * Math.PI) / 180; return [c + r * Math.cos(t), c + r * Math.sin(t)]; };
const f1 = n => n.toFixed(1);
const ticks = (r1, r2, n, skip = 0, c = 280) => Array.from({ length: n }, (_, i) => (skip && i % skip === 0 ? '' : `M${pt(r1, (i * 360) / n, c).map(f1).join(' ')}L${pt(r2, (i * 360) / n, c).map(f1).join(' ')}`)).join('');
const arc = (r, a, b) => `M${pt(r, a).map(f1).join(' ')}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${pt(r, b).map(f1).join(' ')}`;
/* Ośmioramienna gwiazda */
const st8 = (x, y, r) => `M${Array.from({ length: 16 }, (_, i) => { const q = i % 4 === 0 ? r : i % 2 === 0 ? r * 0.45 : r * 0.17, t = (i * Math.PI) / 8; return `${f1(x + q * Math.sin(t))} ${f1(y - q * Math.cos(t))}`; }).join('L')}Z`;
const Star = ({ s = 24, className = '' }) => <svg className={`star ${className}`} width={s} height={s} viewBox="0 0 48 48" aria-hidden="true"><path d={st8(24, 24, 23)}/></svg>;
const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(77);
const SKY = Array.from({ length: 120 }, () => [rnd() * 100, rnd() * 100, [0.6, 0.8, 1.1, 1.5][Math.floor(rnd() * 4)], 0.25 + rnd() * 0.55]);
const Sky = () => <svg className="skyb" aria-hidden="true">{SKY.map(([x, y, r, o], i) => <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} opacity={o}/>)}</svg>;
const Gw = () => <div className="gw"><i/><Star s={15}/><i/></div>;
const TICK72 = ticks(246, 278, 72);

/* Tarcza z podziałką */
const Disc = ({ children, className = '', stars }) => <div className={`disc ${className}`}><svg viewBox="0 0 560 560" aria-hidden="true"><circle cx="280" cy="280" r="278" className="o"/><path d={TICK72}/><circle cx="280" cy="280" r="244"/></svg><div>{children}</div>{stars && [0, 90, 180, 270].map(a => { const [x, y] = pt(312, a); return <i key={a} style={{ left: `${x / 5.6}%`, top: `${y / 5.6}%` }}><Star s={15}/></i>; })}</div>;
const Seg = ({ items, className = '' }) => <div className={`seg ${className}`} role="tablist">{items.map(([k, l, on, go, n]) => <button key={k} role="tab" aria-selected={on} className={on ? 'on' : ''} onClick={go}>{l}{n != null && <em> {n}</em>}</button>)}</div>;
const Sw = ({ on, onClick, label, icon, tone = '' }) => <button className={`sw ${tone}${on ? ' on' : ''}`} role="switch" aria-checked={on} onClick={onClick}><span>{icon && <Ic n={icon}/>}{label}</span><i><b>{on && <Star s={20}/>}</b></i></button>;
const H = ({ children, n, end }) => <div className="h"><h2>{children}{n != null && <span> {n}</span>}</h2>{end}</div>;

function Rail({ v }) {
  const { X, hero: h } = v;
  return (
    <aside className="rail">
      <svg className="moon" viewBox="0 0 88 92" aria-hidden="true"><path d="M52 24 A24 24 0 1 0 52 68 A18.5 18.5 0 1 1 52 24 Z"/><path d={st8(60, 46, 9)}/></svg>
      <nav>{NAV.map(n => <button key={n} className={n === v.nav ? 'on' : ''} aria-current={n === v.nav ? 'page' : undefined} onClick={() => v.navTo(n)}><Ic n={ICON[n]} s={24}/><span>{X.nav[n]}</span></button>)}</nav>
      <div>{v.nav !== 'character' && <button className="heart" onClick={() => v.navTo('character')} aria-label={`${X.hp} ${h.hp.current} / ${h.hp.max}`}><Ic n="heart"/>{h.hp.current} / {h.hp.max}</button>}
        <button onClick={() => v.open('handy')} aria-label={X.handy.title}><QuillIcon s={24}/></button><button className={v.news ? 'news' : ''} onClick={() => v.open('help')} aria-label={v.news ? `${v.T.UI.help}. ${v.X.news.title}` : v.T.UI.help}><HelpIcon s={24}/></button><button onClick={() => v.open('settings')} aria-label={v.T.UI.settings}><GearIcon s={24}/></button></div>
    </aside>
  );
}

/* Długi rzut obrażeń (2d6+1d8+4) łamie się przed plusem, a nie wychodzi z koła */
const brk = x => String(x).replace(/(?!^)\+/g, '\u200b+');
const Use = ({ v, r }) => { const n = v.usesLeft(r.kind, r.entry); return n == null ? null : <button className="use" disabled={!n} onClick={() => v.use(r.kind, r.entry)}>{v.X.use}</button>; };
const tri = a => `M${[0, 120, 240].map(d => pt(191, a + d).map(f1).join(' ')).join('L')}Z`;
const RING = [arc(206, 0, 359.9), arc(191, 0, 359.9)].join(''), T1 = ticks(191, 206, 180, 5), T2 = ticks(186, 206, 36), T3 = ticks(248, 254, 72);
const RAVEN = [[12, 58, 5], [32, 32, 8], [60, 40, 5], [90, 10, 7], [78, 66, 5], [108, 78, 8], [132, 50, 5]];
const RAVEN_LINES = [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6]].map(([a, b]) => `M${RAVEN[a][0]} ${RAVEN[a][1]}L${RAVEN[b][0]} ${RAVEN[b][1]}`).join('');

function Character({ v }) {
  const { hero: h, X, T, combat } = v;
  const [page, setPage] = useState(0);
  const best = Math.max(...h.abilities.map(a => a.score));
  const atk = v.lists?.attacks || [], pages = Math.max(1, Math.ceil(atk.length / 6)), p = Math.min(page, pages - 1), shown = atk.slice(p * 6, p * 6 + 6);
  const at = (i, n, r, off = 0) => { const [x, y] = pt(r, off + (i * 360) / n); return { left: `${x / 5.6}%`, top: `${y / 5.6}%` }; };
  return (
    <div className={`post${combat ? ' fight' : ''}`}>
      <div className="col lk-y">
        <section className="pan hp"><H>{X.hp}</H><div className="num"><button className="rnd" onClick={() => h.hp.step(-1)} aria-label="−1">−</button><button className="big" onClick={h.hp.edit}>{h.hp.current}<small>{X.of} {h.hp.max}</small></button><button className="rnd" onClick={() => h.hp.step(1)} aria-label="+1">+</button></div><div className="pas good"><i style={{ width: `${h.hp.pct}%` }}/></div><button className="d" onClick={h.hp.editTemp}>{X.temp}: {h.hp.temp}</button></section>
        <section className="pan xp">{combat ? <><H>{X.deathSaves}</H>{[['successes', 'good'], ['failures', 'bad']].map(([k, tone]) => <div key={k} className={`ds t-${tone}`}><span>{X[k]}</span>{[1, 2, 3].map(i => <button key={i} aria-pressed={h.death[k] >= i} aria-label={`${X[k]} ${i}`} onClick={() => h.death.set(k, i)}><i className={h.death[k] >= i ? 'on' : ''}/></button>)}</div>)}</>
          : <><H>{X.xp}</H><div className="num"><button className="xpn" onClick={h.xp.edit}>{h.xp.xp.toLocaleString(v.lang)}<small>{X.of} {h.xp.xpNext?.toLocaleString(v.lang) ?? '—'}</small></button><button className={`rnd${h.xp.canLevelUp ? ' lit' : ''}`} onClick={h.xp.canLevelUp ? () => v.open('xp') : h.xp.edit} aria-label={h.xp.canLevelUp ? T.HERO.levelUp : X.addXp}>{h.xp.canLevelUp ? <Star s={26}/> : '+'}</button></div><div className="pas"><i style={{ width: `${h.xp.pct}%` }}/></div></>}</section>
        <section className="pan stats">{h.stats.map(s => <button key={s.key} onClick={s.edit} aria-label={`${s.label} ${s.text}`}><span>{s.short}</span><b>{s.text}</b></button>)}</section>
        <div className="two"><button className="pil" onClick={() => v.rest('short')} aria-label={X.shortRest}><Ic n="moon" s={17}/>{X.shortR}</button><button className="pil" onClick={() => v.rest('long')} aria-label={X.longRest}><Ic n="sun" s={17}/>{X.longR}</button></div>
        <div className="sts"><button onClick={() => v.open('conditions')}>{X.conditions}<b>{h.conditions.length ? h.conditions.join(', ') : X.none}</b></button><button onClick={() => v.open('exhaustion')}>{X.exhaustion}<b>{h.exhaustion} / 6</b></button></div>
      </div>
      <div className="mid">
        <button className="name" onClick={() => v.open('sheet')}><h1 style={{ '--len': Math.max(6, h.name.length) }}>{h.name}</h1><b>{h.classLabel}</b><small>{h.race || X.sheet}</small>
          <svg className="raven" viewBox="0 0 144 90" aria-hidden="true"><path className="ln" d={RAVEN_LINES}/>{RAVEN.map(([x, y, r]) => <path key={x} d={st8(x, y, r)}/>)}</svg></button>
        <div className="sqw"><div className="sq orb">
          <svg viewBox="0 0 560 560" aria-hidden="true">{!combat && <><circle cx="280" cy="280" r="254" opacity=".35"/><path d={T3} opacity=".4"/></>}<path d={RING}/><path d={T1} opacity=".7"/><path d={T2} strokeWidth="1.4"/><g className="vio"><circle cx="280" cy="224" r="150"/><circle cx="280" cy="336" r="150"/><path d={tri(0) + tri(60)}/></g></svg>
          <button className="face" onClick={v.artHero} aria-label={X.edit_.engraving}><Engraving art={v.heroArt} icon="user" live/></button>
          {combat ? shown.map((r, i) => { const n = v.usesLeft(r.kind, r.entry); return (
            <div key={`${r.kind}${r.id}`} className={`nd at${r.kind === 'spells' ? ' sp' : ''}`} style={at(i, shown.length, 200)}><button onClick={() => v.go(r.kind, r.entry.name, r.id)}><Ic n={r.icon} s={18}/><span>{r.name.replace(/\s*\([^)]*\)\s*$/, '')}</span>{r.right && String(r.right).split(' / ').map((x, j) => (j ? <em key={j}>{brk(x)}</em> : <b key={j}>{x}</b>))}</button>{n != null && <button className="use" disabled={!n} onClick={() => v.use(r.kind, r.entry)}>{X.use}</button>}</div>); })
            : h.abilities.map((a, i) => <button key={a.key} className={`nd${a.score === best ? ' on' : ''}`} style={at(i, 6, 206, 30)} onClick={a.edit}><b>{a.mod}</b><span>{a.label}</span><em>{a.score}</em></button>)}
        </div></div>
        {combat && <div className="abr">{h.abilities.map(a => <button key={a.key} onClick={a.edit}><b>{a.mod}</b>{a.label}</button>)}</div>}
        <div className="bot">{combat && !atk.length && <p className="none">{X.noAttacks}</p>}<Sw on={combat} onClick={() => v.setCombat(!combat)} label={X.combat} icon="swords" tone="red"/>{pages > 1 && <button className="pil" onClick={() => setPage((p + 1) % pages)}>{X.more(`${p * 6 + 1}–${Math.min(atk.length, p * 6 + 6)}`, atk.length)}<Ic n="chevron-right" s={16}/></button>}</div>
      </div>
      <div className="col r">
        <section className="pan"><H>{X.saves}</H><div className="c2">{h.saves.map(l => <ProfRow key={l.key} l={l} T={T}/>)}</div></section>
        {combat ? [['abilities', X.abilities, X.noAbilities], ['ready', X.ready, X.noReady]].map(([k, t, none]) => <section key={k} className="pan flx"><H n={v.lists[k].length}>{t}</H><div className="lk-y fade">{v.lists[k].map(r => <div key={`${r.kind}${r.id}`} className="fr"><button onClick={() => v.go(r.kind, r.entry.name, r.id)}><b>{r.name}{r.qty > 1 && <em> ×{r.qty}</em>}{r.uses && <em> {r.uses[0]}/{r.uses[1]}</em>}</b><small>{statBelow(r) && <em>{r.right} </em>}{r.sub}</small></button>{r.right && !statBelow(r) && <strong>{r.right}</strong>}<Use v={v} r={r}/></div>)}{!v.lists[k].length && <p className="none">{none}</p>}</div></section>)
          : <section className="pan flx"><H>{X.skills}</H><div className="lk-y sk">{h.skills.map(l => <ProfRow key={l.key} l={l} T={T}/>)}</div></section>}
      </div>
    </div>
  );
}

const Row = ({ r, v }) => (
  <button className={`rz t-${r.tone}${r.id === v.selId ? ' on' : ''}`} onClick={() => v.pick(r.id)} aria-current={r.id === v.selId}>
    <i><Ic n={r.icon} s={16}/></i><span><b>{r.name}{r.qty > 1 && <em> ×{r.qty}</em>}</b><small>{r.steps ? <>{Array.from({ length: Math.min(10, r.steps[1]) }, (_, i) => (i < r.steps[0] ? <Star key={i} s={14}/> : <u key={i}/>))}</> : <>{statBelow(r) ? <u className="st">{r.right}</u> : r.sub}{r.on && <em>, {(v.kind === 'inventory' ? v.X.equipped : v.kind === 'spells' ? v.X.prepared : v.X.inCombat).toLowerCase()}</em>}</>}</small></span>
    {r.uses && <strong>{r.uses[0]}/{r.uses[1]}</strong>}{r.right && !statBelow(r) && <strong>{r.right}</strong>}{r.pinned && <span className="t-gold"><PinIcon on s={15}/></span>}
  </button>
);
function List({ v }) {
  const { X } = v;
  return (
    <div className="lst">
      <Seg items={v.tabs.map(t => [t.id, t.label, t.on, t.go, t.n])}/>
      <div className="tools"><Search v={v}/>{v.kind !== 'quests' && <FilterBtn v={v}/>}</div>
      <div className="pan flx"><div className="lk-y fade" key={v.kind}>{v.list.sections.map(s => <section key={s.key}><H n={v.kind === 'quests' ? s.rows.length : null}>{s.title}</H>{s.rows.map(r => <Row key={r.id} r={r} v={v}/>)}</section>)}{!v.list.shown && <p className="none">{v.query || v.filterCount || v.total ? X.nothing : X.empty[v.kind]}</p>}</div>
        {v.nav === 'equipment' && <footer>{v.kind === 'spells' ? <button className="slots" onClick={() => v.open('slots')}>{v.slots.map(s => <span key={s.lv}>{s.label} <b>{s.left}/{s.max}</b></span>)}{!v.slots.length && X.slotsBtn}<Ic n="chevron-right" s={16}/></button> : <><span className="t-gold"><Ic n="coins"/></span>{v.coins.map(c => <button key={c.key} onClick={c.edit}><b>{c.n}</b> {c.label}</button>)}</>}</footer>}</div>
      <button className="pil main" onClick={v.add}>+ {X.addKind[v.kind]}</button>
    </div>
  );
}
const Actions = ({ d, X }) => <div className="acts">{d.kind !== 'sessions' && d.kind !== 'quests' && <button className={`rnd${d.entry.pinned ? ' lit' : ''}`} aria-pressed={!!d.entry.pinned} onClick={d.pin} aria-label={d.entry.pinned ? X.unpin : X.pin}><PinIcon on={d.entry.pinned}/></button>}<button className="rnd" onClick={() => d.edit()} aria-label={X.edit}><EditIcon/></button></div>;
const sizeOf = t => (t.length > 30 ? 'xs' : t.length > 17 ? 's' : '');
const Head = ({ d }) => <><div className={`mt t-${d.kind === 'inventory' ? 'gold' : d.row.tone}`}><Ic n={d.row.icon} s={17}/>{d.tag}</div><h1 className={sizeOf(d.row.name)}>{d.row.name}</h1>{d.sub && <p className="sub">{d.sub}</p>}</>;
const Box = ({ v, d }) => { const go = boxGo(v, d); const Tag = go ? 'button' : 'div'; return <Tag className="fbx" onClick={go}><i><Ic n={d.box.icon} s={22}/></i><span><small>{d.box.label}{d.box.note && d.box.note !== v.X.link.faction && `, ${d.box.note}`}</small><b>{d.box.name}</b></span></Tag>; };
const Node = ({ style, up, tone, icon, name, sub, onClick, children, ...rest }) => <button className={`wz t-${tone}${up ? ' up' : ''}`} style={style} onClick={onClick} {...rest}><i>{children || <Ic n={icon} s={27}/>}</i><span><b>{name}</b>{sub && <small>{sub}</small>}</span></button>;

const OFF = [[0, -200], [192, -104], [118, 172], [-118, 172], [-192, -104]];
const PICK = [[], [0], [4, 1], [0, 2, 3], [4, 1, 2, 3], [0, 1, 2, 3, 4]];
function StarMap({ v }) {
  const { detail: d, X } = v;
  const { nodes, all, p, pages, next } = relPageOf(v);
  const ps = PICK[nodes.length].map(i => OFF[i]);
  return <>
    <div className="sqw"><div className="sq map">
      <svg viewBox="0 0 560 560" aria-hidden="true"><path d={arc(226, -58, 58) + arc(226, 84, 276)} opacity=".35"/><g className="vio">{ps.map(([x, y], i) => <path key={i} d={`M280 280L${280 + x} ${280 + y}`}/>)}</g>{ps.map(([x, y], i) => <path key={i} className="s" d={st8(280 + x * 0.71, 280 + y * 0.71, 6)}/>)}</svg>
      <Disc><Engraving art={d.art} icon={d.row.icon} live/></Disc>
      {nodes.map((n, i) => <Node key={n.key} style={{ left: `${(280 + ps[i][0]) / 5.6}%`, top: `${(280 + ps[i][1]) / 5.6}%` }} up={ps[i][1] === -200} tone={n.tone} icon={n.icon} name={n.name} sub={n.label} onClick={() => goNode(v, n)}/>)}
    </div></div>
    <div className="cap"><h2>{X.relOf}</h2><p>{all.length ? X.tapNode : X.noRel}</p>{pages > 1 && <button className="pil" onClick={next}>{X.more(`${p * 5 + 1}–${Math.min(all.length, p * 5 + 5)}`, all.length)}<Ic n="chevron-right" s={16}/></button>}</div>
  </>;
}
/* Cele zadania jako gwiazdy na pierścieniu */
function GoalRing({ v }) {
  const { detail: d, X } = v;
  const g = d.quest.goals, n = g.length, many = n > 6, r = 172;
  return <>
    <div className="sqw"><div className={`sq map ring${many ? ' many' : ''}`}>
      <svg viewBox="0 0 560 560" aria-hidden="true"><circle cx="280" cy="280" r={r + 22} opacity=".3"/><g className="vio">{g.map((_, i) => { const [x, y] = pt(r, (i * 360) / n); return <path key={i} d={`M280 280L${f1(x)} ${f1(y)}`} opacity=".6"/>; })}</g>
        {n > 1 && g.map((x, i) => <path key={i} className={x.done && g[(i + 1) % n].done ? 'lit' : 'dsh'} d={arc(r, (i * 360) / n, ((i + 1) * 360) / n)}/>)}</svg>
      <Disc><CardArt d={d} X={X}/></Disc>
      {g.map((x, i) => { const [a, b] = pt(r, (i * 360) / n); return <Node key={x.id ?? i} style={{ left: `${a / 5.6}%`, top: `${b / 5.6}%` }} up={b < 200} tone={x.done ? 'gold' : 'dim'} name={many ? '' : x.text} sub={many ? '' : x.done ? X.done : X.todo} role="checkbox" aria-checked={!!x.done} aria-label={x.text} onClick={() => d.quest.flip(x.id)}><Star s={many ? 24 : 40}/></Node>; })}
    </div></div>
    <div className="cap"><h2>{X.goalsN(d.quest.progress[0], d.quest.progress[1])}</h2></div>
  </>;
}

function Detail({ v }) {
  const { detail: d, X, T } = v;
  if (!d) return <div className="det"><NoCard v={v} btn="pil main"/></div>;
  const item = ['inventory', 'skills', 'spells'].includes(d.kind), rel = !item && v.view === 'rel', q = d.quest;
  const top = <div className="dtop">{!item && <Seg items={[['desc', X.desc, !rel, () => v.setView('desc')], ['rel', X.relations, rel, () => v.setView('rel'), d.rel.nodes.length]]}/>}<Actions d={d} X={X}/></div>;
  if (item) {
    const short = d.stats.filter(([, x]) => String(x).length <= 9), long = d.stats.filter(([, x]) => String(x).length > 9), tall = d.art?.shape === 'tall';
    return (
      <div className="det two2">
        <div className="mid2"><div className="dt1"><Head d={d}/></div>
          <div className="sqw"><div className="sq astro"><svg viewBox="0 0 560 560" aria-hidden="true"><circle cx="280" cy="280" r="262" opacity=".35"/><path d={ticks(254, 262, 72)} opacity=".45"/><circle className="fil" cx="280" cy="280" r="234"/><path d={ticks(217, 234, 180)} opacity=".7"/></svg>
            <div className="face"><svg viewBox="0 0 560 560" className="vio" aria-hidden="true"><circle cx="280" cy="280" r="200"/><circle cx="216" cy="280" r="160"/><circle cx="344" cy="280" r="160"/><path d="M0 280H560M280 0V560"/></svg><CardArt d={d} X={X} className={tall ? 'tall' : ''}/></div>
            {short.map(([l, x], i) => { const [a, b] = pt(232, [308, 98, 152][i]); return <div key={l} className="nd" style={{ left: `${a / 5.6}%`, top: `${b / 5.6}%` }}><b className={String(x).length > 6 ? 'xs' : String(x).length > 3 ? 's' : ''}>{brk(x)}</b><span>{l.toLowerCase()}</span></div>; })}</div></div>
          <div className="bot">{d.toggle && <Sw on={d.toggle.on} label={d.toggle.label} onClick={() => d.patch({ [d.toggle.key]: !d.toggle.on })}/>}</div></div>
        <div className="rcol">{top}<section className="pan flx txtc"><div className="lk-y fade" key={d.id}>
          {d.use && <div className="uses"><span>{d.entry.uses?.max > 0 ? X.charges : d.kind === 'spells' ? X.slots : X.qty}<b>{d.use.left}{d.entry.uses?.max > 0 && ` / ${d.entry.uses.max}`}</b></span><button className="pil main" disabled={!d.use.left} onClick={d.use.run}>{X.use}</button></div>}
          {long.length > 0 && <dl className="lk-meta">{long.map(([l, x]) => <div key={l} style={{ display: 'contents' }}><dt>{l}</dt><dd>{x}</dd></div>)}</dl>}
          <Texts d={d} X={X}/><Tags d={d}/></div></section></div>
      </div>
    );
  }
  if (rel || q) return (
    <div className="det two2">
      <div className="mid2"><div className="dtop">{top.props.children[0]}</div>{rel ? <StarMap key={d.id} v={v}/> : <GoalRing key={d.id} v={v}/>}</div>
      <div className="rcol"><div className="dtop">{top.props.children[1]}</div><section className="pan flx txtc"><div className="lk-y fade" key={d.id}><Head d={d}/>{d.box && (q || rel) && <Box v={v} d={d}/>}<Gw/>
        {q?.goals.length > 6 && <><H>{X.goals}</H><div className="gls">{q.goals.map((g, i) => <button key={g.id ?? i} className={`gl${g.done ? ' on' : ''}`} role="checkbox" aria-checked={!!g.done} onClick={() => q.flip(g.id)}><Star s={22}/><span>{g.text}</span></button>)}</div></>}
        <Texts d={d} X={X}/><Tags d={d}/>
        {q && <><H>{X.state}</H><div className="stt">{['active', 'completed', 'failed'].map(s => <button key={s} className={`pil${q.status === s ? ' on' : ''}`} aria-pressed={q.status === s} onClick={() => q.setStatus(s)}>{T.LABELS.questStatus[s]}</button>)}</div></>}</div>
        {q && <button className="pil main" onClick={q.addGoal}>+ {X.addGoal}</button>}</section></div>
    </div>
  );
  const ss = d.rel.sessions;
  return (
    <div className="det">{top}
      <div className="nag"><Disc><CardArt d={d} X={X}/></Disc><div><Head d={d}/>{d.box && <Box v={v} d={d}/>}</div></div>
      <div className={`opk${ss.length ? '' : ' one'}`}><section className="pan flx txtc"><div className="lk-y fade" key={d.id}><Texts d={d} X={X}/><Tags d={d}/></div></section>
        {ss.length > 0 && <section className="pan flx wkr"><H n={ss.length}>{X.inChronicle}</H><div className="lk-y fade">{ss.map((s, i) => <button key={s.id} className={i % 2 ? 'b' : ''} onClick={() => v.go('sessions', s.title, s.id)}>{i < ss.length - 1 && <svg viewBox="0 0 22 74" preserveAspectRatio="none" aria-hidden="true"><path d={i % 2 ? 'M22 0L0 74' : 'M0 0L22 74'}/></svg>}<i><Star s={24}/></i><span><b>{s.title?.trim() || X.session(s.number)}</b><small>{shortDay(s.date, v.lang)}</small></span></button>)}</div></section>}</div>
    </div>
  );
}

const Y = [92, 10, 100, 0, 84, 5, 74];   // 0 = najwyżej, 100 = najniżej, gdzie jeszcze mieści się podpis
function StarPath({ v }) {
  const { chron: c, X } = v;
  const w = c.window, s = useSlider(c, 7), x = i => ((i + 0.5) / w.length) * 100;
  return (
    <div className="trail">
      <div className="sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={w.map((_, i) => `${x(i)},${Y[i]}`).join(' ')}/>{c.start > 0 && <line x1="0" y1="45" x2={x(0)} y2={Y[0]}/>}{c.start + 7 < s.n && <line x1={x(6)} y1={Y[6]} x2="100" y2="45"/>}</svg>
        {w.map((it, i) => { const on = it.id === c.sel?.id; return <button key={it.id} className={on ? 'on' : ''} style={{ left: `${x(i)}%`, top: `calc(var(--t) + (100% - var(--t) - var(--b)) * ${Y[i] / 100})`, width: `${100 / w.length}%` }} onClick={() => v.pick(it.id)}><i><Star s={on ? 46 : 32}/></i><b>{it.title}</b><small>{it.day}</small></button>; })}</div>
      {s.n > 7 && <div className="slide"><button className="rnd" disabled={c.start === 0} onClick={() => c.setStart(c.start - 6)} aria-label={X.prev}><Ic n="chevron-right" className="flip"/></button>
        <div className="track" {...s.props} aria-label={X.path}><span style={{ left: `${s.left}%`, width: `${s.width}%` }}/>{s.n <= 90 && c.items.map((it, i) => { const inW = i >= c.start && i < c.start + 7, l = `${((i + 0.5) / s.n) * 100}%`; return inW ? <em key={it.id} style={{ left: l }}><Star s={it.id === c.sel?.id ? 22 : 14}/></em> : <u key={it.id} style={{ left: l }}/>; })}{c.items.map((it, i) => (it.n === 1 || it.n % 10 === 0) && <small key={it.id} style={{ left: `${((i + 0.5) / s.n) * 100}%` }}>{it.n}</small>)}</div>
        <button className="rnd" disabled={c.start >= s.max} onClick={() => c.setStart(c.start + 6)} aria-label={X.next}><Ic n="chevron-right"/></button></div>}
    </div>
  );
}
function Chronicle({ v }) {
  const { chron: c, detail: d, X } = v;
  const list = c.view === 'list';
  const links = cls => c.inThis.length > 0 && <div className={cls}>{c.inThis.map(n => <button key={n.key} className={`t-${n.tone}`} onClick={() => goNode(v, n)}><i><Ic n={n.icon} s={list ? 22 : 17}/></i><span><b>{n.name}</b>{list && <small>{n.sub}</small>}</span></button>)}</div>;
  const card = d && <section className="pan flx entry"><div className="eh"><div><h1 className={sizeOf(c.sel.title)}>{c.sel.title}</h1><p className="sub">{X.session(c.sel.n)}, {c.sel.day}</p></div><Actions d={d} X={X}/></div><Gw/><div className="lk-y fade txtc" key={d.id}><Texts d={d} X={X}/><Tags d={d}/></div>{!list && links('chips')}</section>;
  return (
    <div className={`kron ${c.view}`}>
      <div className="ktop"><h1>{X.nav.sessions}</h1><Seg items={[['path', X.path, !list, () => c.setView('path')], ['list', X.list, list, () => c.setView('list')]]}/><span>{!list && c.items.length > 7 ? X.sessRange(c.window[0].n, c.window[c.window.length - 1].n, c.total) : X.sessionsN(c.items.length)}</span><Search v={v}/><button className="pil main" onClick={v.add}>+ {X.newEntry}</button></div>
      {!c.items.length ? (c.total ? <p className="none pad">{X.nothing}</p> : <NoCard v={v} btn="pil main"/>) : list ? (
        <div className="kl"><section className="pan flx"><div className="lk-y fade">{c.months.map(m => <section key={m.key}><H>{m.title}</H>{m.items.map(it => <button key={it.id} className={`ent${it.id === c.sel?.id ? ' on' : ''}`} onClick={() => v.pick(it.id)}><i>{it.n}</i><span><b>{it.title}</b><small>{it.day}</small>{it.snippet && <p>{it.snippet}</p>}</span></button>)}</section>)}</div></section>
          <div className="kr"><div className="nag"><Disc><CardArt d={d} X={X}/></Disc>{links('lnk lk-y')}</div>{card}</div></div>
      ) : <><StarPath v={v}/><div className="kp"><div className="sqw"><Disc className="fit" stars><CardArt d={d} X={X}/></Disc></div>{card}</div></>}
    </div>
  );
}

export default function Gwiazdy({ v }) {
  return <div className="gz"><Sky/><Rail v={v}/><main>{v.nav === 'character' ? <Character v={v}/> : v.nav === 'sessions' ? <Chronicle v={v}/> : <div className="spl"><List v={v}/><Detail v={v}/></div>}</main></div>;
}
