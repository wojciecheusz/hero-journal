import { useEffect, useMemo, useState } from 'react';
import { Portal } from '../shared/Overlay';
import { useEscape } from '../hooks/useEscape';
import { formatDay } from '../utils/dates';
import Icon from '../shared/icons';
import { useViewport } from './useViewport';
import { Seg } from './EditWindow';
import { SearchIcon } from './parts';
import { rowOf } from './model';
import { today } from '../constants/gameConstants';
import { readSkipped, unknownNames, writeSkipped } from './names';
import RecapPage from './RecapPage';
import DicePage from './DicePage';
import { noteTarget, searchAll } from './handyLib';

/* Niezapisana notatka czeka na urządzeniu (klucz spoza „hj_", więc bez chmury) */
const noteKey = pid => `hjdraft:${pid}:quick`;
const read = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const write = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch { /* brak miejsca lub tryb prywatny */ } };

function Note({ X, lang, pid, sessions, onNote }) {
  const N = X.handy;
  const [text, setText] = useState(() => read(noteKey(pid)));
  const [to, setTo] = useState(() => noteTarget(sessions, today()));
  const last = sessions[0];
  useEffect(() => { write(noteKey(pid), text); }, [pid, text]);
  const save = () => { write(noteKey(pid), ''); onNote(to, text); };
  const lastName = last && ((last.title || '').trim() || X.session(last.number));
  return (
    <div className="lk-note-in">
      <textarea data-no-autoresize autoFocus value={text} placeholder={N.notePh} aria-label={N.note} onChange={e => setText(e.target.value)}/>
      {last && <div className="lk-to" role="radiogroup" aria-label={N.where}>
        <button role="radio" aria-checked={to != null} className={to != null ? 'on' : ''} onClick={() => setTo(last.id)}><b>{N.toLast}</b><small>{lastName}{last.date && `, ${formatDay(last.date, lang)}`}</small></button>
        <button role="radio" aria-checked={to == null} className={to == null ? 'on' : ''} onClick={() => setTo(null)}><b>{N.toNew}</b><small>{formatDay(today(), lang)}</small></button>
      </div>}
      <button className="lk-btn main block" disabled={!text.trim()} onClick={save}>{N.save}</button>
    </div>
  );
}

/* Nazwy z notatek, które nie mają jeszcze własnego wpisu */
function Names({ X, pid, data, matcher, onOpen, onNew }) {
  const N = X.handy;
  const [skip, setSkip] = useState(() => readSkipped(pid));
  const [cur, setCur] = useState(null);
  const [all, setAll] = useState(false);
  const list = useMemo(() => unknownNames(data, matcher, skip), [data, matcher, skip]);
  if (!list.length) return null;
  return (
    <section className="lk-names"><h3 className="lk-h"><span>{N.names} {list.length}</span><i/></h3>
      {!cur && <p className="lk-note">{N.namesNote}</p>}
      <div>{(all ? list : list.slice(0, 10)).map(g => <button key={g.key} className={`lk-chip${cur?.key === g.key ? ' on' : ''}`} aria-expanded={cur?.key === g.key} onClick={() => setCur(cur?.key === g.key ? null : g)}>{g.name}{g.places.length > 1 && <small> {g.places.length}</small>}</button>)}
        {!all && list.length > 10 && <button className="lk-chip" onClick={() => setAll(true)}>{N.namesMore(list.length - 10)}</button>}</div>
      {cur && <div className="lk-name"><b>{cur.name}</b>
        {cur.places.slice(0, 3).map(p => <button key={`${p.kind}${p.entry.id}`} onClick={() => onOpen(p.kind, p.entry)}><small>{(p.entry.name ?? p.entry.title ?? '').trim() || X.session(p.entry.number)}</small><span>{p.text}</span></button>)}
        <div className="lk-opts">{['npcs', 'locations', 'factions'].map(k => <button key={k} onClick={() => onNew(k, cur.name)}>+ {N.as[k]}</button>)}<button className="skip" onClick={() => { setSkip(writeSkipped(pid, [...skip, cur.key])); setCur(null); }}>{N.skip}</button></div></div>}
    </section>
  );
}

function Find({ T, X, pid, data, matcher, onOpen, onNew }) {
  const N = X.handy;
  const [q, setQ] = useState('');
  const groups = useMemo(() => searchAll(data, q), [data, q]);
  const label = { ...X.tabs, quests: X.nav.quests, sessions: X.nav.sessions };
  return <>
    <label className="lk-find"><SearchIcon/><input type="search" autoFocus enterKeyHint="search" value={q} placeholder={N.findPh} aria-label={N.findPh} onChange={e => setQ(e.target.value)}/>
      {q && <button onClick={() => setQ('')} aria-label={X.clear}><Icon name="close"/></button>}</label>
    <div className="lk-found">
      {!q.trim() && <Names X={X} pid={pid} data={data} matcher={matcher} onOpen={onOpen} onNew={onNew}/>}
      {!q.trim() && groups.length > 0 && <p className="lk-note">{N.pinned}</p>}
      {!groups.length && <p className="lk-note">{q.trim() ? X.nothing : N.findHint}</p>}
      {groups.map(g => <section key={g.kind}><h3 className="lk-h"><span>{label[g.kind]} {g.items.length}</span><i/></h3>
        {g.items.map(({ entry, snippet }) => {
          const r = g.kind === 'sessions' ? { icon: 'book-open', tone: 'blue', name: (entry.title || '').trim() || X.session(entry.number), sub: (entry.notes || '').trim() ? '' : X.noNotes } : rowOf(g.kind, entry, T);
          return <button key={entry.id} onClick={() => onOpen(g.kind, entry)}><span className={`t-${r.tone}`}><Icon name={r.icon} size={22} color="currentColor"/></span><span><b>{r.name}</b>{(snippet || r.sub) && <small>{snippet || r.sub}</small>}</span></button>;
        })}</section>)}
    </div>
  </>;
}

/* Panel „Podręczne": notatka, przypomnienie, szukanie i kości dostępne z każdego ekranu */
export default function Handy({ T, X, lang, pid, data, matcher, hero, rolls, roller, fight, setFight, onFight, onShare, page, setPage, onNote, onOpen, onNew, onClose }) {
  useEscape(onClose);
  const box = useViewport();
  return (
    <Portal>
      <div className="lk-scrim" onClick={onClose}/>
      <section className={`lk-panel side handy p-${page}`} role="dialog" aria-modal="true" aria-label={X.handy.title} style={{ top: box.top, bottom: 'auto', height: box.height }}>
        <header><Seg value={page} label={X.handy.title} onChange={setPage} options={['note', 'recap', 'find', 'dice'].map(k => [k, X.handy.pages[k]])}/><button className="lk-close" onClick={onClose} aria-label={X.close}><Icon name="close"/></button></header>
        <div className="lk-scroll">
          {page === 'note' ? <Note X={X} lang={lang} pid={pid} sessions={data.sessions} onNote={onNote}/> : page === 'recap' ? <RecapPage T={T} X={X} lang={lang} data={data} matcher={matcher} hero={hero} onOpen={onOpen} onShare={onShare}/> : page === 'dice' ? <DicePage T={T} X={X} lang={lang} data={data} hero={hero} rolls={rolls} roller={roller} fight={fight} setFight={setFight} onFight={onFight}/> : <Find T={T} X={X} pid={pid} data={data} matcher={matcher} onOpen={onOpen} onNew={onNew}/>}
        </div>
      </section>
    </Portal>
  );
}
