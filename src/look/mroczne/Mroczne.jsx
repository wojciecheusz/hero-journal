import Engraving from '../Engraving';
import { decor, pixelDecor } from '../art';
import { NAV, statBelow } from '../model';
import { Ic, PinIcon, EditIcon, QuillIcon, HelpIcon, GearIcon, ProfRow, Search, FilterBtn, Texts, Tags, CardArt, NoCard } from '../parts';
import { shortDay, useSlider, goNode, boxGo, relPageOf } from '../partsLib';
import './mroczne.css';

const ICON = { character: 'sword', equipment: 'backpack', world: 'globe', sessions: 'book-open', quests: 'quest' };

const Arch = ({ className = '', children, onClick, label }) => {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag className={`arch ${className}`} onClick={onClick} aria-label={label}>
      <div className="arch-in">{children}<i/></div>
      <svg viewBox="0 0 200 266" preserveAspectRatio="none" aria-hidden="true"><path d="M3 263 V100 C3 58 48 25 100 3 C152 25 197 58 197 100 V263 Z"/><path className="thin" d="M9 257 V102 C9 63 52 31 100 10 C148 31 191 63 191 102 V257 Z"/></svg>
      <b className="gemtop"/>
    </Tag>
  );
};
const Head = ({ children, n, end }) => <div className="hd"><h2>{children}{n != null && <span> {n}</span>}</h2><b className="dia"/><i/>{end}</div>;
const Rhomb = ({ icon, tone, big, on, children }) => <span className={`rh t-${tone}${big ? ' big' : ''}${on ? ' on' : ''}`}><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 1 L35 18 L18 35 L1 18 Z"/></svg><em>{children || <Ic n={icon} s={big ? 25 : 17}/>}</em></span>;
const Toggle = ({ on }) => <svg className={`tg${on ? ' on' : ''}`} width="52" height="26" viewBox="0 0 52 26" aria-hidden="true"><path d="M13 1 H39 L51 13 L39 25 H13 L1 13 Z"/><path className="k" d="M0 0 L8 -8 L16 0 L8 8 Z" transform={`translate(${on ? 28 : 8} 13)`}/></svg>;

function Bar({ v }) {
  const { hero: h, X } = v;
  return (
    <header className="bar">
      <div className="bar-l">{v.nav !== 'character' && <button onClick={() => v.navTo('character')} aria-label={X.nav.character}><span className="mini"><Engraving art={v.heroArt} icon="user"/></span><b>{h.hp.current}</b> / {h.hp.max}</button>}</div>
      <nav>{NAV.map(n => (
        <button key={n} className={n === v.nav ? 'on' : ''} aria-current={n === v.nav ? 'page' : undefined} onClick={() => v.navTo(n)}><Ic n={ICON[n]}/><span>{X.nav[n]}</span>
          <svg viewBox="0 0 120 9" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4.5 H50 L60 0 L70 4.5 L60 9 L50 4.5 M70 4.5 H120"/></svg></button>))}</nav>
      <div className="bar-r"><button onClick={() => v.open('handy')} aria-label={X.handy.title}><QuillIcon/></button><button className={v.news ? 'news' : ''} onClick={() => v.open('help')} aria-label={v.news ? `${v.T.UI.help}. ${v.X.news.title}` : v.T.UI.help}><HelpIcon/></button><button onClick={() => v.open('settings')} aria-label={v.T.UI.settings}><GearIcon/></button></div>
    </header>
  );
}

const Use = ({ v, r }) => { const n = v.usesLeft(r.kind, r.entry); return n == null ? null : <button className="use" disabled={!n} onClick={() => v.use(r.kind, r.entry)}>{v.X.use}</button>; };
const FightRow = ({ v, r }) => (
  <div className="fr"><button onClick={() => v.go(r.kind, r.entry.name, r.id)}><Rhomb icon={r.icon} tone={r.kind === 'inventory' && r.entry.type === 'weapon' ? 'bad' : 'gold'}/><span><b>{r.name}{r.qty > 1 && <em> ×{r.qty}</em>}{r.uses && <em> {r.uses[0]}/{r.uses[1]}</em>}</b><small>{statBelow(r) && <em>{r.right} </em>}{r.sub}</small></span></button>
    {r.right && !statBelow(r) && <strong>{r.right}</strong>}<Use v={v} r={r}/></div>
);

function Character({ v }) {
  const { hero: h, X, T, combat } = v;
  return (
    <div className={`post${combat ? ' fight' : ''}`}>
      <div className="abbey"><i style={{ WebkitMaskImage: `url("${decor('opactwo')}")`, maskImage: `url("${decor('opactwo')}")` }}/><b style={{ '--px': `url("${pixelDecor('opactwo-mroczne')}")` }}/></div>
      <div className="hero">
        <Arch className="portrait" onClick={v.artHero} label={X.edit_.engraving}><Engraving art={v.heroArt} icon="user" live/></Arch>
        <div className="who">
          <button className="switch" role="switch" aria-checked={combat} onClick={() => v.setCombat(!combat)}><Ic n="swords" s={22}/>{X.combat}<Toggle on={combat}/></button>
          <button className="name" onClick={() => v.open('sheet')}><h1 style={{ '--len': Math.max(6, h.name.length) }}>{h.name}</h1><span>{h.classLabel}</span><small>{h.race || X.sheet}</small></button>
          {combat ? <div className="death"><span>{X.deathSaves}</span>{[['successes', 'good'], ['failures', 'bad']].map(([k, tone]) => <div key={k} className={`t-${tone}`}><small>{X[k]}</small>{[1, 2, 3].map(i => <button key={i} aria-pressed={h.death[k] >= i} aria-label={`${X[k]} ${i}`} onClick={() => h.death.set(k, i)}><i className={h.death[k] >= i ? 'on' : ''}/></button>)}</div>)}</div>
            : <div className="xp"><button onClick={h.xp.edit}><span>{X.xp} <b>{h.xp.xp.toLocaleString(v.lang)}</b><em>{h.xp.xpNext?.toLocaleString(v.lang) ?? '—'}</em></span><i><b style={{ width: `${h.xp.pct}%` }}/></i></button><button className={`box${h.xp.canLevelUp ? ' lit' : ''}`} onClick={h.xp.canLevelUp ? () => v.open('xp') : h.xp.edit}>{h.xp.canLevelUp ? T.HERO.levelUp : `+ ${X.addXp}`}</button></div>}
        </div>
        <section className="hp">
          <svg className="orn" viewBox="0 0 330 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 H140 L150 8 C156 8 158 2 165 1 C172 2 174 8 180 8 H330"/></svg><b className="gemtop"/>
          <div className="sp"><span className="g">{X.hp}</span><button className="d" onClick={h.hp.editTemp}>{X.temp} <b>{h.hp.temp}</b></button></div>
          <div className="sp num"><button className="box sq" onClick={() => h.hp.step(-1)} aria-label="−1">−</button><button className="big" onClick={h.hp.edit}>{h.hp.current}<small> / {h.hp.max}</small></button><button className="box sq" onClick={() => h.hp.step(1)} aria-label="+1">+</button></div>
          <div className="hpbar"><i style={{ width: `${h.hp.pct}%` }}/></div>
          <div className="sp two"><button className="box" onClick={() => v.rest('short')}><Ic n="moon" s={17}/>{X.shortR}</button><button className="box" onClick={() => v.rest('long')}><Ic n="sun" s={17}/>{X.longR}</button></div>
          <div className="sp"><button className="d" onClick={() => v.open('conditions')}>{X.conditions}: <b>{h.conditions.length ? h.conditions.join(', ') : X.none}</b></button><button className="d r" onClick={() => v.open('exhaustion')}>{X.exhaustion} <b>{h.exhaustion} / 6</b></button></div>
        </section>
      </div>
      <div className="stats">{h.stats.map(s => <button key={s.key} onClick={s.edit}><span>{s.label}</span><b>{s.text}</b></button>)}</div>
      {combat ? <>
        <div className="abs c">{h.abilities.map(a => <div key={a.key} className={a.strong ? 'on' : ''}><button onClick={a.edit}><small>{a.label}</small><b>{a.mod}</b></button><button onClick={a.save.edit}><small>{X.saveShort}</small><b className="s">{a.save.text}</b></button></div>)}</div>
        <div className="lists">{[['attacks', X.attacks, X.noAttacks], ['abilities', X.abilities, X.noAbilities], ['ready', X.ready, X.noReady]].map(([k, title, none]) => <section key={k}><Head n={v.lists[k].length}>{title}</Head><div className="lk-y fade">{v.lists[k].map(r => <FightRow key={`${r.kind}${r.id}`} v={v} r={r}/>)}{!v.lists[k].length && <p className="none">{none}</p>}</div></section>)}</div>
      </> : <>
        <div className="abs">{h.abilities.map(a => <button key={a.key} className={a.strong ? 'on' : ''} onClick={a.edit}><svg viewBox="0 0 170 158" preserveAspectRatio="none" aria-hidden="true"><path d="M1 157 V52 C1 30 44 14 85 2 C126 14 169 30 169 52 V157 Z"/></svg><Ic n={a.icon}/><b>{a.mod}</b><small>{a.label} <em>{a.score}</em></small></button>)}</div>
        <div className="profs"><section><Head>{X.saves}</Head><div className="cols one">{h.saves.map(l => <ProfRow key={l.key} l={l} T={T}/>)}</div></section><section><Head>{X.skills}</Head><div className="cols">{h.skills.map(l => <ProfRow key={l.key} l={l} T={T}/>)}</div></section></div>
      </>}
    </div>
  );
}

const Row = ({ r, v }) => (
  <button className={`row${r.id === v.selId ? ' on' : ''}`} onClick={() => v.pick(r.id)} aria-current={r.id === v.selId}>
    <Rhomb icon={r.icon} tone={r.tone}/><span><b>{r.name}{r.qty > 1 && <em> ×{r.qty}</em>}</b><small>{statBelow(r) ? <em>{r.right}</em> : r.sub}{r.on && <em>, {v.kind === 'inventory' ? v.X.equipped.toLowerCase() : v.kind === 'spells' ? v.X.prepared.toLowerCase() : v.X.inCombat.toLowerCase()}</em>}</small></span>
    {r.uses && <strong>{r.uses[0]}/{r.uses[1]}</strong>}{r.right && !statBelow(r) && <strong>{r.right}</strong>}
    {r.steps && <span className="steps">{r.steps[0]} {v.X.of} {r.steps[1]}<i className={`t-${r.tone}`}>{Array.from({ length: Math.min(8, r.steps[1]) }, (_, i) => <u key={i} className={i < r.steps[0] ? 'on' : ''}/>)}</i></span>}
    {r.pinned && <span className="pin"><PinIcon on s={17}/></span>}
  </button>
);

function ListSide({ v }) {
  const { X } = v;
  return (
    <aside className="side">
      <div className="atabs" role="tablist">{v.tabs.map(t => <button key={t.id} role="tab" aria-selected={t.on} className={t.on ? 'on' : ''} onClick={t.go}><svg viewBox="0 0 154 52" preserveAspectRatio="none" aria-hidden="true"><path d="M1 52 V22 C1 12 40 7 77 1 C114 7 153 12 153 22 V52"/></svg><span>{t.label} <em>{t.n}</em></span></button>)}</div>
      <div className="tools"><Search v={v}/>{v.kind !== 'quests' && <FilterBtn v={v}/>}<button className="add" onClick={v.add}>+ {X.add}</button></div>
      <div className="lk-y fade rows" key={v.kind}>{v.list.sections.map(s => <section key={s.key}><Head n={v.kind === 'quests' ? s.rows.length : null}>{s.title}</Head>{s.rows.map(r => <Row key={r.id} r={r} v={v}/>)}</section>)}
        {!v.list.shown && <p className="none">{v.query || v.filterCount || v.total ? X.nothing : X.empty[v.kind]}</p>}</div>
      {v.nav === 'equipment' && <footer>{v.kind === 'spells' ? <button className="slots" onClick={() => v.open('slots')}>{v.slots.map(s => <span key={s.lv}>{s.label} <b>{s.left}/{s.max}</b></span>)}<em>{X.slotsBtn}</em></button> : <><Ic n="coins" s={22}/>{v.coins.map(c => <button key={c.key} onClick={c.edit}><b>{c.n}</b> {c.label}</button>)}<small>{X.equippedN(v.equippedN, v.data.inventory.length)}</small></>}</footer>}
    </aside>
  );
}

const Actions = ({ d, X }) => <div className="acts">{d.kind !== 'sessions' && d.kind !== 'quests' && <button className={d.entry.pinned ? 'on' : ''} aria-pressed={!!d.entry.pinned} onClick={d.pin} aria-label={d.entry.pinned ? X.unpin : X.pin}><PinIcon on={d.entry.pinned}/></button>}<button onClick={() => d.edit()} aria-label={X.edit}><EditIcon/></button></div>;
const Title = ({ children }) => <h1 className={children.length > 34 ? 'xs' : children.length > 20 ? 's' : ''}>{children}</h1>;
const Box = ({ v, d }) => { const go = boxGo(v, d); const Tag = go ? 'button' : 'div'; return <Tag className="fbox" onClick={go}><Rhomb icon={d.box.icon} tone="gold" big/><span><small>{d.box.label}</small><b>{d.box.name}</b></span>{d.box.note && d.box.note !== v.X.link.faction && <em>{d.box.note}</em>}</Tag>; };

function RelMap({ v }) {
  const { detail: d, X } = v;
  const { nodes, all, next, pages, p } = relPageOf(v);
  const A = [[0, -206], [222, -104], [150, 178], [-150, 178], [-222, -104]];
  const at = nodes.length === 1 ? [A[0]] : nodes.length === 2 ? [A[4], A[1]] : nodes.length === 3 ? [A[0], A[2], A[3]] : nodes.length === 4 ? [A[4], A[1], A[2], A[3]] : A;
  if (!all.length) return <p className="none pad">{X.noRel}</p>;
  return (
    <div className="map"><div className="map-in">
      <svg viewBox="-287 -262 574 524" aria-hidden="true">{at.slice(0, nodes.length).map(([x, y], i) => <g key={i}><path className="edge" d={`M0 0 L${x} ${y}`}/><path className="gem" d="M0 -5 L5 0 L0 5 L-5 0 Z" transform={`translate(${x * .66} ${y * .66})`}/></g>)}
        {Array.from({ length: 30 }, (_, i) => <circle key={i} className="scal" r="13.5" cx={125 * Math.cos(i * Math.PI / 15)} cy={125 * Math.sin(i * Math.PI / 15)}/>)}<circle className="ring" r="119"/></svg>
      <div className="disc"><Engraving art={d.art} icon={d.row.icon} live/></div>
      {nodes.map((n, i) => <button key={n.key} className={`node${at[i][1] < 0 && !at[i][0] ? ' up' : ''}`} style={{ left: `${(at[i][0] + 287) / 5.74}%`, top: `${(at[i][1] + 262) / 5.24}%` }} onClick={() => goNode(v, n)}><Rhomb icon={n.icon} tone={n.tone} big/><b>{n.name}</b><small>{n.label}</small></button>)}
    </div>{pages > 1 && <button className="box pager" onClick={next}>{X.more(`${p * 5 + 1}–${Math.min(all.length, p * 5 + 5)}`, all.length)}<Ic n="chevron-right" s={18}/></button>}</div>
  );
}

function Card({ v }) {
  const { detail: d, X, T } = v;
  if (!d) return <section className="kart"><NoCard v={v} btn="add"/></section>;
  const tabs = d.kind === 'inventory' || d.kind === 'skills' || d.kind === 'spells' ? null : [['desc', X.desc, null], ['rel', X.relations, d.rel.nodes.length]];
  const rel = tabs && v.view === 'rel';
  const item = !tabs;
  return (
    <section className={`kart k-${d.kind}`}>
      <div className="ttl"><Title>{d.row.name}</Title><Actions d={d} X={X}/></div>
      <div className={`meta t-${d.kind === 'inventory' ? 'gold' : d.row.tone}`}><Ic n={d.row.icon} s={18}/>{d.tag}{d.sub && <span>{d.sub}</span>}</div>
      {tabs && <div className="dtabs" role="tablist">{tabs.map(([k, l, n]) => <button key={k} role="tab" aria-selected={v.view === k} className={v.view === k ? 'on' : ''} onClick={() => v.setView(k)}>{l}{n != null && <em> {n}</em>}</button>)}</div>}
      {rel ? <RelMap key={d.id} v={v}/> : item ? (
        <div className={`item${d.art?.shape === 'tall' ? '' : ' std'}`} key={d.id}>
          <div className="lk-y fade itxt">
            {d.stats.length > 0 && <div className="istats">{d.stats.map(([l, x]) => <div key={l}><b className={String(x).length > 9 ? 's' : ''}>{x}</b><small>{l}</small></div>)}</div>}
            {d.toggle && <button className="itog" role="switch" aria-checked={d.toggle.on} onClick={() => d.patch({ [d.toggle.key]: !d.toggle.on })}>{d.toggle.label}<Toggle on={d.toggle.on}/></button>}
            {d.use && <div className="itog"><span>{d.entry.uses?.max > 0 ? `${X.charges} ${d.use.left} / ${d.entry.uses.max}` : d.kind === 'spells' ? `${X.slots}: ${d.use.left}` : `${X.qty}: ${d.use.left}`}</span><button className="use" disabled={!d.use.left} onClick={d.use.run}>{X.use}</button></div>}
            <Texts d={d} X={X}/><Tags d={d}/>
          </div>
          <Arch className="iart"><CardArt d={d} X={X}/></Arch>
        </div>
      ) : (
        <div className="lk-y fade body" key={d.id}>
          <div className="topline">
            <Arch className="cart"><CardArt d={d} X={X}/></Arch>
            <div className="aside">
              {d.box && <Box v={v} d={d}/>}
              {d.quest ? <><Head>{X.state}</Head><div className="seg3">{['active', 'completed', 'failed'].map(s => <button key={s} className={d.quest.status === s ? 'on' : ''} aria-pressed={d.quest.status === s} onClick={() => d.quest.setStatus(s)}>{T.LABELS.questStatus[s]}</button>)}</div>
                {d.quest.goals.length > 0 && <><Head n={`${d.quest.progress[0]} ${X.of} ${d.quest.progress[1]}`}>{X.progress}</Head><div className="prog">{d.quest.goals.slice(0, 10).map((g, i) => <span key={g.id ?? i} className={g.done ? 'on' : ''}><u>{g.done && <Ic n="check" s={13}/>}</u></span>)}</div></>}</>
                : <><Head n={d.rel.sessions.length || null}>{X.inChronicle}</Head><div className="chl lk-y">{d.rel.sessions.map(s => <button key={s.id} onClick={() => v.go('sessions', s.title, s.id)}><Star/><b>{s.title?.trim() || X.session(s.number)}</b><small>{shortDay(s.date, v.lang)}</small></button>)}{!d.rel.sessions.length && <p className="none">{X.noChron}</p>}</div></>}
            </div>
          </div>
          <div className="txts"><Texts d={d} X={X}/>
            {d.quest && <><Head end={<button className="lnk" onClick={d.quest.addGoal}>+ {X.addGoal}</button>}>{X.goals}</Head>{d.quest.goals.map((g, i) => <button key={g.id ?? i} className={`goal${g.done ? ' on' : ''}`} role="checkbox" aria-checked={!!g.done} onClick={() => d.quest.flip(g.id)}><u>{g.done && <Ic n="check" s={14}/>}</u><span>{g.text}</span></button>)}</>}
            <Tags d={d}/></div>
        </div>
      )}
    </section>
  );
}
const Star = ({ s = 17 }) => <svg width={s} height={s} viewBox="0 0 17 17" aria-hidden="true" className="star"><path d="M8.5 0 L10 7 L17 8.5 L10 10 L8.5 17 L7 10 L0 8.5 L7 7 Z"/></svg>;

function Path({ v }) {
  const { chron: c, X } = v;
  const w = c.window, ys = [80, 24, 100, 0, 76, 10, 62];
  const s = useSlider(c, 7);
  const x = i => ((i + .5) / Math.max(w.length, 1)) * 100;
  return (
    <div className="trail">
      <div className="sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={w.map((_, i) => `${x(i)},${ys[i]}`).join(' ')}/>{c.start > 0 && <line x1="0" y1="45" x2={x(0)} y2={ys[0]}/>}{c.start + 7 < s.n && <line x1={x(6)} y1={ys[6]} x2="100" y2="45"/>}</svg>
        {w.map((it, i) => <button key={it.id} className={it.id === c.sel?.id ? 'on' : ''} style={{ left: `${x(i)}%`, top: `calc(var(--t) + (100% - var(--t) - var(--b)) * ${ys[i] / 100})`, width: `${100 / w.length}%` }} onClick={() => v.pick(it.id)}><i>{it.id === c.sel?.id ? <Rhomb tone="gold" big on><Star s={26}/></Rhomb> : <Star s={24}/>}</i><b>{it.title}</b><small>{it.day}</small></button>)}</div>
      {s.n > 7 && <div className="slide"><button className="box sq" disabled={c.start === 0} onClick={() => c.setStart(c.start - 6)} aria-label={X.prev}><Ic n="arrow-left"/></button>
        <div className="track" {...s.props} aria-label={X.path}><i/>{s.n <= 80 && c.items.map((it, i) => <u key={it.id} className={it.id === c.sel?.id ? 'on' : ''} style={{ left: `${((i + .5) / s.n) * 100}%` }}/>)}<span style={{ left: `${s.left}%`, width: `${s.width}%` }}/><small>{c.items[0].n}</small><small className="r">{c.items[s.n - 1].n}</small></div>
        <button className="box sq" disabled={c.start >= s.max} onClick={() => c.setStart(c.start + 6)} aria-label={X.next}><Ic n="arrow-right"/></button></div>}
    </div>
  );
}

function Entry({ v, wide }) {
  const { chron: c, detail: d, X } = v;
  if (!d) return <section className="kart">{c.total ? <p className="none pad">{X.nothing}</p> : <NoCard v={v} btn="add"/>}</section>;
  const meta = <div className="smeta">{X.session(c.sel.n)}, {c.sel.day}<b className="dia r"/><i/></div>;
  const links = c.inThis.length > 0 && <div className="inthis"><Head n={c.inThis.length}>{X.inThis}</Head><div className="lk-y">{c.inThis.map(n => <button key={n.key} onClick={() => goNode(v, n)}><Rhomb icon={n.icon} tone={n.tone}/><span><b>{n.name}</b><small>{n.sub}</small></span></button>)}</div></div>;
  return (
    <section className={`kart entry${wide ? ' wide' : ''}`} key={d.id}>
      {wide && <Arch className="eart"><CardArt d={d} X={X}/></Arch>}
      <div className="ecol">
        <div className="ttl"><Title>{c.sel.title}</Title><Actions d={d} X={X}/></div>{meta}
        <div className="lk-y fade body">{!wide && <div className="topline"><Arch className="cart"><CardArt d={d} X={X}/></Arch><div className="aside">{links}</div></div>}
          <div className="txts"><Texts d={d} X={X}/>{wide && links}</div></div>
      </div>
    </section>
  );
}

function Chronicle({ v }) {
  const { chron: c, X } = v;
  const list = c.view === 'list';
  return (
    <div className={`kron ${c.view}`}>
      <div className="ktools"><div className="seg2">{[['path', X.path], ['list', X.list]].map(([k, l]) => <button key={k} className={c.view === k ? 'on' : ''} aria-pressed={c.view === k} onClick={() => c.setView(k)}>{l}</button>)}</div>
        <span>{!list && c.items.length > 7 ? X.sessRange(c.window[0].n, c.window[c.window.length - 1].n, c.total) : X.sessionsN(c.items.length)}</span><Search v={v}/><button className="add" onClick={v.add}>+ {X.newEntry}</button></div>
      {list ? <div className="split"><aside className="side"><div className="lk-y fade rows">{c.months.map(m => <section key={m.key}><Head>{m.title}</Head>{m.items.map(it => <button key={it.id} className={`row sess${it.id === c.sel?.id ? ' on' : ''}`} onClick={() => v.pick(it.id)}><Rhomb tone="gold" on={it.id === c.sel?.id}>{it.n}</Rhomb><span><b>{it.title}<time>{it.day.replace(/ \d{4}$/, '')}</time></b><small>{it.snippet || X.noNotes}</small></span></button>)}</section>)}</div></aside><Entry v={v}/></div>
        : <>{c.items.length > 0 && <Path v={v}/>}<Entry v={v} wide/></>}
    </div>
  );
}

export default function Mroczne({ v }) {
  return <div className="mr"><Bar v={v}/><main>{v.nav === 'character' ? <Character v={v}/> : v.nav === 'sessions' ? <Chronicle v={v}/> : <div className="split"><ListSide v={v}/><Card v={v}/></div>}</main></div>;
}
