import Engraving from '../Engraving';
import { decor, pixelDecor } from '../art';
import { NAV, statBelow } from '../model';
import { formatDay } from '../../utils/dates';
import { Ic, PinIcon, EditIcon, QuillIcon, HelpIcon, GearIcon, ProfRow, Search, FilterBtn, Texts, Tags, CardArt, NoCard } from '../parts';
import { useSlider, goNode, boxGo, relPageOf } from '../partsLib';
import './manuskrypt.css';

const ICON = { character: 'sword', equipment: 'backpack', world: 'globe', sessions: 'book-open', quests: 'quest' };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];

/* Rozeta: dziesięć płatków wokół koła */
const PETALS = Array.from({ length: 10 }, (_, i) => [39 + 31 * Math.sin((i * Math.PI) / 5), 39 - 31 * Math.cos((i * Math.PI) / 5)].map(n => n.toFixed(1)).join(' '));
const ROSE = `M${PETALS[0]}${[...PETALS.slice(1), PETALS[0]].map(p => `A9.8 9.8 0 0 1 ${p}`).join('')}Z`;
const Rose = ({ s = 54, tone = '', thin, children }) => (
  <span className={`rose ${tone}`} style={{ width: s, height: s }}><svg viewBox="0 0 78 78" aria-hidden="true"><path d={ROSE}/>{!thin && <circle cx="39" cy="39" r="27"/>}</svg><em>{children}</em></span>
);
const Rule = () => <svg className="rule" viewBox="0 0 490 14" aria-hidden="true"><path d="M-900 7 H205 C222 7 222 1 230 1 C238 1 238 13 245 13 C252 13 252 1 260 1 C268 1 268 7 285 7 H1390"/><circle cx="245" cy="6" r="2.6"/></svg>;
/* Inicjał z filigranem */
const Initial = ({ l, s }) => (
  <svg className="ini" style={{ width: s, height: s }} viewBox="0 0 124 124" aria-hidden="true">
    <rect x="1" y="1" width="122" height="122" className="o"/><rect x="7" y="7" width="110" height="110" className="i"/>
    <g className="f"><path d="M12 112 C30 104 22 84 38 80 C52 77 54 94 44 95 C36 96 36 87 42 87"/><path d="M112 12 C94 20 102 40 86 44 C72 47 70 30 80 29 C88 28 88 37 82 37"/><path d="M112 112 C104 96 88 102 84 88 C81 76 97 72 99 81 C100 88 92 89 91 84"/><path d="M12 12 C18 26 30 20 32 34 C33 44 19 45 19 36 C19 31 26 30 26 35"/></g>
    <g className="l"><path d="M24 104 q9 -2 9 -11 q-10 1 -9 11"/><path d="M100 20 q-9 2 -9 11 q10 -1 9 -11"/><path d="M103 103 q-2 -9 -11 -9 q1 10 11 9"/><path d="M16 22 q2 9 11 8 q-2 -9 -11 -8"/></g>
    <text x="62" y="94" textAnchor="middle">{l}</text>
  </svg>
);
const Title = ({ text, s, as: H = 'h1' }) => <div className="inih"><Initial l={text.slice(0, 1)} s={s}/><H aria-label={text} style={{ '--len': Math.max(5, text.length - 1) }}>{text.slice(1)}</H></div>;
const Rub = ({ children, n, end }) => <div className="rub"><h2>{children}{n != null && <span> {n}</span>}</h2>{end}</div>;
const Dots = () => <i className="dots"/>;
const Plate = ({ children, className = '' }) => <div className={`plate ${className}`}><div>{children}</div></div>;
const Oak = () => { const m = `url("${decor('dab-papier')}")`; return <><div className="oak" style={{ WebkitMaskImage: m, maskImage: m }}/><div className="oak px" style={{ '--px': `url("${pixelDecor('drzewo-manuskrypt')}")` }}/></>; };

function Top({ v }) {
  const { hero: h, X } = v;
  return (
    <header className="top">
      <nav>{NAV.map(n => <button key={n} className={n === v.nav ? 'on' : ''} aria-current={n === v.nav ? 'page' : undefined} onClick={() => v.navTo(n)}><Ic n={ICON[n]} s={19}/><span>{X.nav[n]}</span></button>)}</nav>
      <div><button className="heart" style={v.nav === 'character' ? { visibility: 'hidden' } : undefined} onClick={() => v.navTo('character')} aria-label={`${X.hp} ${h.hp.current} / ${h.hp.max}`}><Ic n="heart" s={18}/>{h.hp.current} / {h.hp.max}</button>
        <button onClick={() => v.open('handy')} aria-label={X.handy.title}><QuillIcon/></button><button className={v.news ? 'news' : ''} onClick={() => v.open('help')} aria-label={v.news ? `${v.T.UI.help}. ${v.X.news.title}` : v.T.UI.help}><HelpIcon/></button><button onClick={() => v.open('settings')} aria-label={v.T.UI.settings}><GearIcon/></button></div>
    </header>
  );
}
const Use = ({ v, r }) => { const n = v.usesLeft(r.kind, r.entry); return n == null ? null : <button className="use" disabled={!n} onClick={() => v.use(r.kind, r.entry)}>{v.X.use}</button>; };
const FRow = ({ v, r, line }) => (
  <div className={`fr${line ? ' line' : ''}${statBelow(r) ? ' two' : ''}`}><button onClick={() => v.go(r.kind, r.entry.name, r.id)}>{line && <Ic n={r.icon}/>}<b>{r.name}{r.qty > 1 && <em> ×{r.qty}</em>}{r.uses && <em> {r.uses[0]}/{r.uses[1]}</em>}</b>{statBelow(r) ? <small className="st"><strong>{r.right}</strong>{r.sub && `, ${r.sub}`}</small> : <><small>{r.sub}</small>{line && <Dots/>}</>}</button>{r.right && !statBelow(r) && <strong>{r.right}</strong>}<Use v={v} r={r}/></div>
);

function Character({ v }) {
  const { hero: h, X, T, combat } = v;
  const best = Math.max(...h.abilities.map(a => a.score));
  return <>
    <section className="pg left post">
      <button className={`ribbon${combat ? ' on' : ''}`} role="switch" aria-checked={combat} onClick={() => v.setCombat(!combat)}><svg viewBox="0 0 104 118" aria-hidden="true"><path d="M1 0 H103 V116 L52 96 L1 116 Z"/><path className="t" d="M7 0 V106 L52 89 L97 106 V0"/></svg><Ic n="swords" s={24}/><b>{X.combat}</b><small>{combat ? X.on : X.off}</small></button>
      <button className="name" onClick={() => v.open('sheet')}><Initial l={h.name.slice(0, 1)}/><span><h1 aria-label={h.name} style={{ '--len': Math.max(4, h.name.length - 1) }}>{h.name.slice(1)}</h1><b>{h.classLabel}</b><small>{h.race || X.sheet}</small></span></button>
      <div className="mid">
        <Plate className="por"><button className="art" onClick={v.artHero} aria-label={X.edit_.engraving}><Engraving art={v.heroArt} icon="user" live/></button></Plate>
        <div className="hp">
          <Rub end={<button className="d" onClick={h.hp.editTemp}>{X.temp} <b>{h.hp.temp}</b></button>}>{X.hp}</Rub>
          <div className="num"><button className="rnd" onClick={() => h.hp.step(-1)} aria-label="−1">−</button><button className="big" onClick={h.hp.edit}>{h.hp.current}<small> / {h.hp.max}</small></button><button className="rnd" onClick={() => h.hp.step(1)} aria-label="+1">+</button></div>
          <div className="pas red"><i style={{ width: `${h.hp.pct}%` }}/></div>
          {combat ? <div className="death"><span>{X.deathSaves}</span><div>{[['successes', 'good'], ['failures', 'bad']].map(([k, tone]) => <div key={k}><small>{X[k]}</small><p className={`t-${tone}`}>{[1, 2, 3].map(i => <button key={i} aria-pressed={h.death[k] >= i} aria-label={`${X[k]} ${i}`} onClick={() => h.death.set(k, i)}><i className={h.death[k] >= i ? 'on' : ''}/></button>)}</p></div>)}</div></div>
            : <><div className="xp"><button onClick={h.xp.edit}>{X.xp}<br/><b>{h.xp.xp.toLocaleString(v.lang)}</b> <span>{X.of} {h.xp.xpNext?.toLocaleString(v.lang) ?? '—'}</span></button><button className={`bb${h.xp.canLevelUp ? ' main' : ''}`} onClick={h.xp.canLevelUp ? () => v.open('xp') : h.xp.edit}>{h.xp.canLevelUp ? T.HERO.levelUp : `+ ${X.addXp}`}</button></div><div className="pas"><i style={{ width: `${h.xp.pct}%` }}/></div></>}
        </div>
      </div>
      <div className="two"><button className="bb" onClick={() => v.rest('short')}><Ic n="moon" s={17}/>{X.shortRest}</button><button className="bb" onClick={() => v.rest('long')}><Ic n="sun" s={17}/>{X.longRest}</button></div>
      <div className="sts"><button onClick={() => v.open('conditions')}>{X.conditions}: <b>{h.conditions.length ? h.conditions.join(', ') : X.none}</b></button><button onClick={() => v.open('exhaustion')}>{X.exhaustion} <b>{h.exhaustion} / 6</b></button></div>
      {combat ? <div className="atk"><Rub n={v.lists.attacks.length}>{X.attacks}</Rub><div className="lk-y fade">{v.lists.attacks.map(r => <FRow key={`${r.kind}${r.id}`} v={v} r={r} line/>)}{!v.lists.attacks.length && <p className="none">{X.noAttacks}</p>}</div></div> : <Oak/>}
    </section>
    <section className="pg right post">
      <div className="roses">{h.abilities.map(a => <div key={a.key}><button onClick={a.edit}><Rose s={78} tone={a.score === best ? 'red' : ''}><b>{a.mod}</b></Rose><span>{a.label}</span>{!combat && <small>{a.score}</small>}</button>{combat && <button onClick={a.save.edit}><small>{X.saveShort} <b className={a.strong ? 'r' : ''}>{a.save.text}</b></small></button>}</div>)}</div>
      <Rule/><div className="stats">{h.stats.map(s => <button key={s.key} onClick={s.edit}><b>{s.text}</b><span>{s.short}</span></button>)}</div><Rule/>
      {combat ? <div className="lists">{[['abilities', X.abilities, X.noAbilities], ['ready', X.ready, X.noReady]].map(([k, t, none]) => <section key={k}><Rub n={v.lists[k].length}>{t}</Rub><div className="lk-y fade">{v.lists[k].map(r => <FRow key={`${r.kind}${r.id}`} v={v} r={r}/>)}{!v.lists[k].length && <p className="none">{none}</p>}</div></section>)}</div>
        : <div className="profs lk-y"><Rub>{X.saves}</Rub><div className="cols sv">{h.saves.map(l => <ProfRow key={l.key} l={l} T={T}><Dots/></ProfRow>)}</div><Rub>{X.skills}</Rub><div className="cols">{h.skills.map(l => <ProfRow key={l.key} l={l} T={T}><Dots/></ProfRow>)}</div></div>}
    </section>
  </>;
}

function Row({ r, v }) {
  const quest = v.kind === 'quests';
  return (
    <button className={`row${r.id === v.selId ? ' on' : ''}${quest ? ' q' : ''}${statBelow(r) ? ' two' : ''}`} onClick={() => v.pick(r.id)} aria-current={r.id === v.selId}>
      {quest ? <Rose s={46} thin tone={{ completed: 'green', failed: 'red' }[r.entry.status] || ''}>{r.steps ? <b>{r.steps[0]}/{r.steps[1]}</b> : <Ic n={r.icon} s={20}/>}</Rose> : <span className={`t-${r.tone}`}><Ic n={r.icon}/></span>}
      <b>{r.name}{r.qty > 1 && <em> ×{r.qty}</em>}</b>{!quest && <Dots/>}{r.sub && <small>{r.sub}</small>}
      {r.uses && <strong>{r.uses[0]}/{r.uses[1]}</strong>}{r.right && <strong>{r.right}</strong>}{r.on && <Rose s={17} thin tone="red"/>}{r.pinned && <span className="t-gold"><PinIcon on s={16}/></span>}
    </button>
  );
}
function ListPage({ v }) {
  const { X } = v;
  return (
    <section className={`pg left spis s-${v.kind}`}>
      <div className="tabs" role="tablist">{v.tabs.map(t => <button key={t.id} role="tab" aria-selected={t.on} className={t.on ? 'on' : ''} onClick={t.go}>{t.label}<em>{t.n}</em></button>)}</div>
      <div className="tools"><Search v={v}/>{v.kind !== 'quests' && <FilterBtn v={v}/>}<button className="add" onClick={v.add}>+ {X.add}</button></div>
      <div className="lk-y fade rows" key={v.kind}>{v.list.sections.map(s => <section key={s.key}><Rub n={v.kind === 'quests' ? s.rows.length : null}>{s.title}</Rub>{s.rows.map(r => <Row key={r.id} r={r} v={v}/>)}</section>)}
        {!v.list.shown && <p className="none">{v.query || v.filterCount || v.total ? X.nothing : X.empty[v.kind]}</p>}</div>
      {(v.nav === 'equipment' || v.kind === 'npcs') && <footer><Rule/><div>
        {v.kind === 'npcs' ? v.relCounts.filter(([k, n]) => n && k !== 'hostile').map(([k, n]) => <span key={k}>{X.rel[k]} <b>{n}</b></span>)
          : v.kind === 'spells' ? <button className="slots" onClick={() => v.open('slots')}>{v.slots.map(s => <span key={s.lv}>{s.label} <b>{s.left}/{s.max}</b></span>)}<u>{X.slotsBtn}</u></button>
            : <><span className="t-gold"><Ic n="coins" s={22}/></span>{v.coins.map(c => <button key={c.key} onClick={c.edit}><b>{c.n}</b> {c.label}</button>)}<span className="end">{X.equippedN(v.equippedN, v.data.inventory.length)}</span></>}
      </div></footer>}
    </section>
  );
}
const Actions = ({ d, X }) => <div className="acts">{d.kind !== 'sessions' && d.kind !== 'quests' && <button aria-pressed={!!d.entry.pinned} onClick={d.pin} aria-label={d.entry.pinned ? X.unpin : X.pin}><PinIcon on={d.entry.pinned} s={21}/></button>}<button onClick={() => d.edit()} aria-label={X.edit}><EditIcon s={21}/></button></div>;
const sizeOf = t => (t.length > 34 ? 'xs' : t.length > 16 ? 's' : '');
const Box = ({ v, d }) => { const go = boxGo(v, d); const Tag = go ? 'button' : 'div'; return <Tag className="chip" onClick={go}><Rose tone={d.kind === 'quests' ? 'red' : ''}><Ic n={d.box.icon} s={24}/></Rose><span><small>{d.box.label.toLowerCase()}</small><b>{d.box.name}</b></span></Tag>; };
const Body = ({ d, X, children, className = '' }) => <div className={`lk-y fade txt0 ${className}`} key={d.id}><Texts d={d} X={X}/>{children}<Tags d={d}/></div>;

/* Drzewo powiązań wyrasta z inicjału */
const NODE = [[236, 58], [400, 140], [388, 274], [84, 274], [72, 140]];
const BRANCH = [
  { d: 'M236 214 C236 185 238 156 236 128', l: [[238, 170, -40, .9], [235, 152, 210, .8]] },
  { d: 'M236 214 C262 178 300 196 330 172 C346 160 356 150 372 146', c: 'M296 190 C292 164 268 166 272 180 C275 190 288 186 284 178', l: [[312, 186, -70, .9], [346, 162, 40, .8]] },
  { d: 'M235 290 C270 268 296 300 330 288 C344 284 352 280 362 278', c: 'M290 284 C288 258 262 258 266 272 C269 282 282 278 278 270 M330 288 C346 308 326 322 318 310', l: [[314, 292, 60, .8], [270, 284, 80, .7]] },
  { d: 'M235 290 C202 268 176 300 142 288 C128 284 120 280 110 278', c: 'M182 284 C184 258 210 258 206 272 C203 282 190 278 194 270 M142 288 C126 308 146 322 154 310', l: [[158, 292, 110, .8], [202, 284, 100, .7]] },
  { d: 'M236 214 C210 178 172 196 142 172 C126 160 116 150 100 146', c: 'M176 190 C180 164 204 166 200 180 C197 190 184 186 188 178', l: [[160, 186, -130, .9], [126, 162, 130, .8]] },
];
const PICK = [[], [0], [4, 1], [4, 0, 1], [4, 1, 2, 3], [4, 0, 1, 2, 3]];
function Tree({ v }) {
  const { detail: d, X } = v;
  const { nodes, all, p, pages, next } = relPageOf(v);
  if (!all.length) return <p className="none pad">{X.noRel}</p>;
  const at = PICK[nodes.length];
  const parts = [{ d: 'M236 330 C232 290 238 252 236 214', l: [[238, 250, -30, .9], [234, 232, 200, .9]] }, ...at.map(i => BRANCH[i])];
  return (
    <div className="tree"><div>
      <svg viewBox="0 0 472 360" aria-hidden="true">{parts.map((b, i) => <g key={i}><path className="b1" d={b.d}/><path className="b2" d={b.d}/>{b.c && <path className="cu" d={b.c}/>}{b.l.map(([x, y, a, s], j) => <path key={j} className="lf" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 0 C4 -9 14 -12 22 -8 C17 -3 20 2 14 3 C10 8 4 5 0 0 Z M2 -1 L16 -5"/>)}</g>)}</svg>
      <span className="root"><Initial l={d.row.name.slice(0, 1)} s={72}/></span>
      {nodes.map((n, i) => <button key={n.key} style={{ left: `${NODE[at[i]][0] / 4.72}%`, top: `${NODE[at[i]][1] / 3.6}%` }} onClick={() => goNode(v, n)}><Rose s={60} tone={n.tone === 'bad' ? 'red' : n.tone === 'good' ? 'green' : ''}><Ic n={n.icon} s={26}/></Rose><span><b>{n.name}</b><small>{n.label}</small></span></button>)}
    </div>{pages > 1 && <button className="bb pager" onClick={next}>{X.more(`${p * 5 + 1}–${Math.min(all.length, p * 5 + 5)}`, all.length)}<Ic n="chevron-right" s={18}/></button>}</div>
  );
}

function CardPage({ v }) {
  const { detail: d, X, T } = v;
  if (!d) return <section className="pg right"><NoCard v={v} btn="add"/></section>;
  const name = d.row.name;
  if (['inventory', 'skills', 'spells'].includes(d.kind)) return (
    <section className="pg right item">
      <div className="hd"><div className={`mtag t-${d.kind === 'spells' ? 'blue' : 'bad'}`}><Ic n={d.row.icon} s={19}/>{d.tag}{d.sub && <i>{d.sub}</i>}</div><Actions d={d} X={X}/></div>
      <h1 className={sizeOf(name)}>{name}</h1>
      <div className="irow"><div className="icol">
        {d.stats.length > 0 && <><Rule/><div className="istats">{d.stats.map(([l, x]) => <div key={l}><b className={String(x).length > 7 ? 's' : ''}>{x}</b><small>{l.toLowerCase()}</small></div>)}</div><Rule/></>}
        {d.toggle && <button className={`seal${d.toggle.on ? ' on' : ''}`} role="switch" aria-checked={d.toggle.on} onClick={() => d.patch({ [d.toggle.key]: !d.toggle.on })}><svg viewBox="0 0 78 78" aria-hidden="true"><path d={ROSE}/>{d.toggle.on && <path className="c" d="M27 40 l9 9 l17 -20"/>}</svg><b>{d.toggle.label}</b></button>}
        {d.use && <div className="uses"><span>{d.entry.uses?.max > 0 ? X.charges : d.kind === 'spells' ? X.slots : X.qty} <b>{d.use.left}{d.entry.uses?.max > 0 && ` / ${d.entry.uses.max}`}</b></span><button className="use" disabled={!d.use.left} onClick={d.use.run}>{X.use}</button></div>}
        <Body d={d} X={X} className="cap"/></div>
        <Plate className={d.art?.shape === 'tall' ? 'tall' : 'std'}><CardArt d={d} X={X}/></Plate></div>
    </section>
  );
  const rel = v.view === 'rel';
  return (
    <section className={`pg right karta k-${d.kind}`}>
      <div className="khead"><Plate><CardArt d={d} X={X}/></Plate><div>
        <div className="hd"><div className={`mtag t-${d.row.tone}`}><Ic n={d.row.icon} s={19}/>{d.tag}</div><Actions d={d} X={X}/></div>
        <h1 className={sizeOf(name)}>{name}</h1>{d.sub && <p className="sub">{d.sub}</p>}{d.box && <Box v={v} d={d}/>}</div></div>
      <div className="tabs l" role="tablist">{[['desc', X.desc], ['rel', X.relations, d.rel.nodes.length]].map(([k, l, n]) => <button key={k} role="tab" aria-selected={v.view === k} className={v.view === k ? 'on' : ''} onClick={() => v.setView(k)}>{l}{n != null && <em>{n}</em>}</button>)}</div>
      {rel ? <Tree key={d.id} v={v}/> : <>
        <Body d={d} X={X} className="cap">{d.quest && <div className="goals"><Rub end={<button className="use" onClick={d.quest.addGoal}>{X.addGoal.toLowerCase()}</button>}>{X.goals}</Rub>{d.quest.goals.map((g, i) => <button key={g.id ?? i} className={`goal${g.done ? ' on' : ''}`} role="checkbox" aria-checked={!!g.done} onClick={() => d.quest.flip(g.id)}><em>{ROMAN[i] || i + 1}</em><span>{g.text}</span><svg viewBox="0 0 26 26" aria-hidden="true"><rect x="3" y="3" width="20" height="20"/>{g.done && <path d="M8 13 l4 4 l7 -9"/>}</svg></button>)}</div>}</Body>
        {d.quest ? <div className="seg3">{['active', 'completed', 'failed'].map(s => <button key={s} className={d.quest.status === s ? 'on' : ''} aria-pressed={d.quest.status === s} onClick={() => d.quest.setStatus(s)}>{T.LABELS.questStatus[s]}</button>)}</div>
          : d.rel.sessions.length > 0 && <footer><Rule/><Rub n={d.rel.sessions.length} end={d.rel.sessions.length > 2 && <button className="use" onClick={() => v.setView('rel')}>{X.all}</button>}>{X.inChronicle}</Rub><div className="wk">{d.rel.sessions.slice(0, 2).map(s => <button key={s.id} onClick={() => v.go('sessions', s.title, s.id)}><em>{s.number}</em><span><b>{s.title?.trim() || X.session(s.number)}</b><small>{formatDay(s.date, v.lang)}</small></span></button>)}</div></footer>}
      </>}
    </section>
  );
}

const Tower = p => <svg className="deco" style={p.style} viewBox="-4 -32 42 34" width="42" height="34" aria-hidden="true"><path className="p" d="M0 0 V-22 H-2 V-30 H2 V-27 H6 V-30 H10 V-27 H14 V-30 H18 V-22 H16 V0 Z"/><path className="p" d="M16 0 V-14 H34 V0 Z"/><path className="r" d="M14 -14 L25 -25 L36 -14 Z"/><path className="k" d="M5 0 V-8 a3 3 0 0 1 6 0 V0 Z"/></svg>;
const Trees = p => <svg className="deco" style={p.style} viewBox="-12 -36 44 40" width="44" height="40" aria-hidden="true">{[[0, 0, 1], [20, 4, .8]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path className="k" d="M0 0 V-12"/><path className="v" d="M0 -34 C9 -32 12 -20 7 -12 C3 -9 -3 -9 -7 -12 C-12 -20 -9 -32 0 -34 Z"/></g>)}</svg>;

/* Droga pielgrzyma: najnowsza sesja na górze */
function Road({ v }) {
  const { chron: c, X } = v;
  const w = [...c.window].reverse(), n = w.length, s = useSlider(c, 7);
  const x = i => (i % 2 ? 148 : 56), y = i => i * 100 + 50;
  let d = `M-4 0 C10 20 ${x(0) - 26} 26 ${x(0)} ${y(0)}`;
  for (let i = 0; i < n - 1; i++) { const k = x(i + 1) > x(i) ? 26 : -26; d += ` C${x(i) + k} ${y(i) + 50} ${x(i + 1) - k} ${y(i + 1) - 50} ${x(i + 1)} ${y(i + 1)}`; }
  d += ` C${x(n - 1) + 10} ${y(n - 1) + 26} ${x(n - 1) + 26} ${n * 100 - 14} ${x(n - 1) + 44} ${n * 100}`;
  return <>
    <div className="road" style={{ '--n': n }}>
      <svg viewBox={`0 0 210 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true"><path className="r1" d={d}/><path className="r2" d={d}/><path className="r3" d={d}/></svg>
      {w.map((it, i) => <button key={it.id} className={it.id === c.sel?.id ? 'on' : ''} onClick={() => v.pick(it.id)}><i style={{ left: x(i) }}><Rose s={it.id === c.sel?.id ? 62 : 54} tone={it.id === c.sel?.id ? 'red' : ''}><b>{it.n}</b></Rose></i><span><b>{it.title}</b><small>{it.day}</small></span></button>)}
      {n > 1 && <Tower style={{ left: 4, top: `${150 / n}%` }}/>}{n > 2 && <Trees style={{ left: 152, top: `${250 / n}%` }}/>}{n > 3 && <Trees style={{ left: 6, top: `${350 / n}%` }}/>}{n > 5 && <Tower style={{ left: 4, top: `${550 / n}%` }}/>}
    </div>
    {s.n > 7 && <div className="slide"><button className="bb sq" disabled={c.start === 0} onClick={() => c.setStart(c.start - 6)} aria-label={X.prev}><Ic n="chevron-right" className="flip"/></button>
      <div className="track" {...s.props} aria-label={X.path}><span style={{ left: `${s.left}%`, width: `${s.width}%` }}/>{s.n <= 90 && c.items.map((it, i) => <u key={it.id} className={it.id === c.sel?.id ? 'on' : i >= c.start && i < c.start + 7 ? 'in' : ''} style={{ left: `${((i + .5) / s.n) * 100}%` }}/>)}<small>{X.sessRange(c.window[0].n, c.window[c.window.length - 1].n, c.total)}</small></div>
      <button className="bb sq" disabled={c.start >= s.max} onClick={() => c.setStart(c.start + 6)} aria-label={X.next}><Ic n="chevron-right"/></button></div>}
  </>;
}
function Chronicle({ v }) {
  const { chron: c, detail: d, X } = v;
  return <>
    <section className="pg left kron">
      <div className="kh"><Title text={X.nav.sessions} s={72}/><button className="add" onClick={v.add}>+ {X.newEntry}</button></div>
      <div className="tools"><div className="seg2">{[['path', X.path], ['list', X.list]].map(([k, l]) => <button key={k} className={c.view === k ? 'on' : ''} aria-pressed={c.view === k} onClick={() => c.setView(k)}>{l}</button>)}</div><Search v={v}/></div>
      {c.view === 'list' ? <div className="lk-y fade rows">{c.months.map(m => <section key={m.key}><Rub>{m.title}</Rub>{m.items.map(it => <button key={it.id} className={`ent${it.id === c.sel?.id ? ' on' : ''}`} onClick={() => v.pick(it.id)}><em>{it.n}</em><span><b>{it.title}</b><small>{it.day}</small>{it.snippet && <p>{it.snippet}</p>}</span></button>)}</section>)}</div>
        : c.items.length > 0 && <Road v={v}/>}
      {!c.items.length && <p className="none pad">{c.total ? X.nothing : X.empty.sessions}</p>}
    </section>
    <section className="pg right wpis">{d ? <>
      <div className="ill"><button className="art" onClick={d.changeArt} aria-label={X.edit_.engraving}>{d.art ? <Engraving key={d.art.id} art={d.art} live variant={d.art.wide ? 'wide' : undefined} className={d.art.wide ? 'contain bare inkp' : 'contain'}/> : <Oak/>}</button><Actions d={d} X={X}/></div>
      <h1 className={sizeOf(c.sel.title)}>{c.sel.title}</h1><p className="sday">{X.session(c.sel.n)}, {c.sel.day}</p><Rule/>
      <Body d={d} X={X} className="cap"/>
      {c.inThis.length > 0 && <footer><Rule/><div className="lk-y ith">{c.inThis.map(n => <button key={n.key} onClick={() => goNode(v, n)}><span className={`t-${n.tone}`}><Ic n={n.icon} s={19}/></span>{n.name}</button>)}</div></footer>}
    </> : <NoCard v={v} btn="add"/>}</section>
  </>;
}

export default function Manuskrypt({ v }) {
  return <div className="ms"><Top v={v}/><main className="book">{v.nav === 'character' ? <Character v={v}/> : v.nav === 'sessions' ? <Chronicle v={v}/> : <><ListPage v={v}/><CardPage v={v}/></>}<i className="gut"/></main></div>;
}
