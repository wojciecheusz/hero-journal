import { useMemo, useState } from 'react';
import Icon from '../shared/icons';
import RichText from '../shared/RichText';
import { formatDay } from '../utils/dates';
import { rowOf } from './model';
import { castOf, lastSessions, openQuests, spent, toLearn } from './recap';

const Row = ({ T, kind, entry, name, sub, right, onOpen }) => {
  const r = kind === 'sessions' ? { icon: 'book-open', tone: 'blue', name } : rowOf(kind, entry, T);
  return <button onClick={() => onOpen(kind, entry)}><span className={`t-${r.tone}`}><Icon name={r.icon} size={22} color="currentColor"/></span><span><b>{r.name}</b>{(sub ?? r.sub) && <small>{sub ?? r.sub}</small>}</span>{right && <em>{right}</em>}</button>;
};

/* „Ostatnio": przypomnienie przed sesją na jednym ekranie */
export default function RecapPage({ T, X, lang, data, matcher, hero, onOpen, onShare }) {
  const R = X.recap;
  const { list, open: first } = useMemo(() => lastSessions(data.sessions), [data.sessions]);
  const [open, setOpen] = useState(first);
  const [all, setAll] = useState(false);
  const cast = useMemo(() => castOf(list, data, matcher), [list, data, matcher]);
  const quests = useMemo(() => openQuests(data.quests), [data.quests]);
  const learn = useMemo(() => toLearn(data, T, X, [...list, ...cast.map(c => c.entry)]), [data, T, X, list, cast]);
  const [allLearn, setAllLearn] = useState(false);
  const used = useMemo(() => spent(data, data.char), [data]);
  const { hp } = hero;
  const state = [
    hp.current < hp.max && [X.hp, `${hp.current} / ${hp.max}`], hp.temp > 0 && [X.temp, hp.temp],
    hero.conditions.length > 0 && [X.conditions, hero.conditions.join(', ')], hero.exhaustion > 0 && [X.exhaustion, `${hero.exhaustion} / 6`],
    ...used.slots.map(s => [`${R.slots}: ${T.LABELS.spellLevel[s.lv]}`, `${s.left} / ${s.max}`]), ...used.items.map(i => [i.name, `${i.left} / ${i.max}`]),
  ].filter(Boolean);
  return (
    <div className="lk-found lk-recap">
      {!list.length && <p className="lk-note">{R.none}</p>}
      {list.map(s => { const on = s.id === open, name = (s.title || '').trim() || X.session(s.number), text = (s.notes || '').trim(); return (
        <section key={s.id} className={on ? 'on' : ''}>
          <button aria-expanded={on} onClick={() => setOpen(on ? null : s.id)}><span className="t-blue"><Icon name="book-open" size={22} color="currentColor"/></span><span><b>{name}</b><small>{[s.date && formatDay(s.date, lang), !text && X.noNotes].filter(Boolean).join(', ')}</small></span></button>
          {on && <div className="txt">{text ? <RichText text={text} self={{ tab: 'sessions', name }}/> : <p>{R.empty}</p>}<button className="lk-btn" onClick={() => onOpen('sessions', s)}>{R.openEntry}</button>{text && <button className="lk-btn" onClick={() => onShare(s)}>{X.share.send}</button>}</div>}
        </section>); })}
      {quests.length > 0 && <><h3 className="lk-h"><span>{R.quests} {quests.length}</span><i/></h3>
        {quests.map(q => <Row key={q.entry.id} T={T} kind="quests" entry={q.entry} sub={q.next ? R.next(q.next) : ''} right={q.progress[1] > 0 && `${q.progress[0]}/${q.progress[1]}`} onOpen={onOpen}/>)}</>}
      {cast.length > 0 && <><h3 className="lk-h"><span>{R.cast} {cast.length}</span><i/></h3>
        {(all ? cast : cast.slice(0, 6)).map(c => <Row key={`${c.kind}${c.entry.id}`} T={T} kind={c.kind} entry={c.entry} onOpen={onOpen}/>)}
        {!all && cast.length > 6 && <button className="lk-chip more" onClick={() => setAll(true)}>{X.handy.namesMore(cast.length - 6)}</button>}</>}
      {learn.length > 0 && <><h3 className="lk-h"><span>{R.learn} {learn.length}</span><i/></h3>
        {(allLearn ? learn : learn.slice(0, 5)).map(l => <Row key={`${l.kind}${l.entry.id}`} T={T} kind={l.kind} entry={l.entry} name={l.kind === 'sessions' ? (l.entry.title || '').trim() || X.session(l.entry.number) : ''} sub={[...l.asks, l.fields.length && R.unknown(l.fields.join(', '))].filter(Boolean).join(' ')} onOpen={onOpen}/>)}
        {!allLearn && learn.length > 5 && <button className="lk-chip more" onClick={() => setAllLearn(true)}>{X.handy.namesMore(learn.length - 5)}</button>}</>}
      <h3 className="lk-h"><span>{R.hero}</span><i/></h3>
      {state.length ? <dl className="lk-state">{state.map(([k, val]) => <div key={k}><dt>{k}</dt><dd>{val}</dd></div>)}</dl> : <p className="lk-note">{R.fresh}</p>}
    </div>
  );
}
