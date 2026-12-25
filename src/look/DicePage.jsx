import { useMemo, useState } from 'react';
import Icon from '../shared/icons';
import { CONDITIONS } from '../constants/gameConstants';
import { numMod } from '../utils/math';
import { Seg, Switch } from './EditWindow';
import { combatLists, rowOf } from './model';
import { ACTIONS, endFight, isConcentration, nextTurn, toggleUsed } from './fight';
import { addDie, crit, formatDice, rollables } from './dice';

const DICE = [4, 6, 8, 10, 12, 20, 100];
const EMPTY = { dice: [], mod: 0 };
const minus = s => String(s).replace('-', '−');

const nameOf = (k, T, X) => T.CONDITIONS[k] || X[k];

/* Rozpisany rzut: odrzucona kość testu jest przekreślona */
function Detail({ r, T, X, lang }) {
  if (r.type === 'check') {
    const kept = r.rolls.indexOf(r.kept);
    return <>{lang === 'pl' ? 'k20' : 'd20'}: {r.rolls.map((x, i) => <span key={i}>{i > 0 && ', '}{i === kept ? <b>{x}</b> : <s>{x}</s>}</span>)}{r.mod !== 0 && ` ${r.mod < 0 ? '−' : '+'} ${Math.abs(r.mod)}`}{r.mode !== 0 && `, ${(r.mode > 0 ? X.handy.adv : X.handy.dis).toLowerCase()}`}{r.mode === 0 && r.why?.length > 0 && `, ${X.handy.even}`}{r.why?.length > 0 && ` (${r.why.map(k => nameOf(k, T, X)).join(', ')})`}</>;
  }
  return <>{formatDice({ dice: r.groups, mod: r.mod }, lang)}: {r.groups.map((g, i) => <span key={i}>{g.sign < 0 ? ' − ' : i > 0 && ' + '}{g.rolls.join(' + ')}</span>)}{r.mod !== 0 && ` ${r.mod < 0 ? '−' : '+'} ${Math.abs(r.mod)}`}</>;
}

/* Tura bohatera i koncentracja */
function Fight({ X, data, hero, fight, setFight, onFight, onCheck }) {
  const F = X.fight;
  const spells = data.spells.filter(isConcentration);
  const [help, setHelp] = useState(false);
  return (
    <div className="lk-turn">
      {fight.round ? <>
        <div className="r"><b>{F.round(fight.round)}</b><button onClick={() => setFight(endFight)}>{F.end}</button><button className="go" onClick={() => setFight(nextTurn)}>{F.next}</button></div>
        <div className="a">{ACTIONS.map(k => <button key={k} aria-pressed={!!fight.used[k]} className={fight.used[k] ? 'used' : ''} onClick={() => setFight(f => toggleUsed(f, k))}><i/>{F[k]}</button>)}</div>
      </> : <button className="go start" onClick={() => { setFight(nextTurn); onFight(); }}><Icon name="swords" size={20} color="currentColor"/>{F.start}</button>}
      {fight.conc ? <div className="c"><span><small>{F.conc}</small><b>{fight.conc}</b></span><button onClick={() => onCheck(F.conc, hero.saves[2].value, 'save:CON')}>{F.save}</button><button onClick={() => setFight(f => ({ ...f, conc: null }))}>{F.stop}</button></div>
        : spells.length > 0 && <div className="c"><small>{F.concOn}</small>{spells.map(s => <button key={s.id} onClick={() => setFight(f => ({ ...f, conc: s.name }))}>{s.name}</button>)}</div>}
      <button className="q" aria-expanded={help} onClick={() => setHelp(h => !h)}>{F.help}<Icon name="chevron-right" size={18} color="currentColor"/></button>
      {help && <dl>{F.acts.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>}
    </div>
  );
}

export default function DicePage({ T, X, lang, data, hero, rolls, roller, fight, setFight, onFight }) {
  const N = X.handy;
  const [mode, setMode] = useState('0');
  const [pool, setPool] = useState(EMPTY);
  const rows = useMemo(() => rollables(combatLists(data), hero.spellAttack), [data, hero.spellAttack]);
  const active = CONDITIONS.filter(c => data.char.conditions?.[c.key]), tired = hero.exhaustion;
  const [last, ...older] = rolls;
  const check = (label, mod, kind, key) => { roller.check(label, mod, { mode: parseInt(mode), kind, key }); setMode('0'); };
  const chip = (label, value, kind) => <button key={label} onClick={() => check(label, value, kind)}><span>{label}</span><b>{minus(numMod(value))}</b></button>;
  const nat = last?.nat;
  return (
    <div className="lk-dice">
      <Fight X={X} data={data} hero={hero} fight={fight} setFight={setFight} onFight={onFight} onCheck={check}/>
      <div className={`lk-res${nat === 20 ? ' best' : nat === 1 ? ' worst' : ''}`} aria-live="polite">
        {last ? <><strong key={last.id}>{minus(last.total)}</strong><div><b>{last.label}</b><small><Detail r={last} T={T} X={X} lang={lang}/></small>{last.fail?.length > 0 ? <em>{X.fight.fails(last.fail.map(k => nameOf(k, T, X)).join(', '))}</em> : last.dc ? <em>{X.fight.result(last.total >= last.dc, last.dc)}</em> : nat > 0 && <em>{nat === 20 ? N.nat20 : N.nat1}</em>}</div></>
          : <><Icon name="dice" size={34} color="currentColor"/><p>{N.diceHint}</p></>}
      </div>
      <div className="lk-pool">
        <div>{DICE.map(s => <button key={s} onClick={() => setPool(p => addDie(p, s))}>{lang === 'pl' ? 'k' : 'd'}{s}</button>)}</div>
        <div><button onClick={() => setPool(p => ({ ...p, mod: Math.max(-99, p.mod - 1) }))} aria-label="−1">−</button><button onClick={() => setPool(p => ({ ...p, mod: Math.min(99, p.mod + 1) }))} aria-label="+1">+</button>
          <button className="go" disabled={!pool.dice.length} onClick={() => roller.dice(N.roll, pool)}>{pool.dice.length ? `${N.throw} ${formatDice(pool, lang)}` : pool.mod ? `… ${minus(numMod(pool.mod))}` : N.pickDice}</button>
          <button disabled={pool === EMPTY} onClick={() => setPool(EMPTY)} aria-label={X.clear}><Icon name="close"/></button></div>
      </div>
      <Seg value={mode} label={N.mode} onChange={setMode} options={[['-1', N.dis], ['0', N.normal], ['1', N.adv]]}/>
      {(active.length > 0 || tired > 0) && <><div className="lk-effects">{active.map(c => <p key={c.key}><b>{T.CONDITIONS[c.key]}.</b> {X.effects[c.key]}</p>)}{tired > 0 && <p><b>{X.exhaustion}.</b> {T.HERO.exhaustionEffects[tired]}</p>}</div>
        <Switch on={!fight.byHand} label={X.fight.auto} onChange={on => setFight(f => ({ ...f, byHand: !on }))}/></>}
      {rows.length > 0 && <><h3 className="lk-h"><span>{N.attacks}</span><i/></h3>
        <div className="lk-atk">{rows.map(r => {
          const row = rowOf(r.kind, r.entry, T), hot = last?.nat === 20 && last.key === r.key;
          return <div key={r.key}><span className={`t-${row.tone}`}><Icon name={row.icon} size={21} color="currentColor"/></span><b>{row.name}</b>
            {r.hit != null && <button onClick={() => check(row.name, r.hit, 'attack', r.key)} aria-label={`${row.name}: ${N.hit} ${numMod(r.hit)}`}>{minus(numMod(r.hit))}</button>}
            {r.dice.map((d, i) => <button key={i} className={`dm${hot ? ' hot' : ''}`} onClick={() => roller.dice(`${row.name}${hot ? `, ${N.crit}` : ''}`, hot ? crit(d) : d, r.key)}>{formatDice(hot ? crit(d) : d, lang)}</button>)}</div>;
        })}</div></>}
      <h3 className="lk-h"><span>{N.checks}</span><i/></h3>
      <div className="lk-chk">{chip(X.stat.initiative, hero.initiative, 'check')}{hero.hp.current === 0 && chip(X.deathSaves, 0, 'save')}{hero.skills.map(l => chip(l.label, l.value, 'check'))}</div>
      <h3 className="lk-h"><span>{X.saves}</span><i/></h3>
      <div className="lk-chk">{hero.saves.map(l => chip(l.label, l.value, `save:${l.attr}`))}</div>
      <h3 className="lk-h"><span>{N.raw}</span><i/></h3>
      <div className="lk-chk">{hero.abilities.map(a => chip(a.label, parseInt(a.mod) || 0, 'check'))}</div>
      {older.length > 0 && <><h3 className="lk-h"><span>{N.history}</span><i/></h3><ul className="lk-hist">{older.map(r => <li key={r.id}><span>{r.label}<small><Detail r={r} T={T} X={X} lang={lang}/></small></span><b>{minus(r.total)}</b></li>)}</ul></>}
    </div>
  );
}
