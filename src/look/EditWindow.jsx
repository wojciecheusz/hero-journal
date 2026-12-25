import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Portal } from '../shared/Overlay';
import Icon from '../shared/icons';
import { clamp, numMod } from '../utils/math';
import { restoreFlattened } from '../utils/markdown';
import { canonTag, displayTag, hasTag } from '../utils/tags';
import { useViewport } from './useViewport';
import { fieldsOf, fieldValue, NAME_KEY, same, withPending, packDraft, openDraft } from './schema';
import { library, artKinds, ART_KIND_FOR, artFor, keepArt } from './art';
import Engraving from './Engraving';

/* ── Szkic w pamięci urządzenia (klucz spoza „hj_", więc bez chmury) ── */
const draftKey = (pid, kind, id) => `hjdraft:${pid}:${kind}:${id}`;
const readDraft = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const writeDraft = (k, v) => { try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch { /* brak miejsca lub tryb prywatny */ } };

export function Seg({ value, options, onChange, label }) {
  return (
    <div className="lk-seg" role="radiogroup" aria-label={label}>
      {options.map(([v, text]) => <button key={v} role="radio" aria-checked={v === value} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{text}</button>)}
    </div>
  );
}

export function Switch({ on, onChange, label }) {
  return <button className={`lk-switch${on ? ' on' : ''}`} role="switch" aria-checked={!!on} onClick={() => onChange(!on)}><span>{label}</span><i><b/></i></button>;
}

function NumberField({ f, value, onChange }) {
  const n = parseInt(value);
  const min = f.min ?? 0, max = f.max ?? 99999;
  const put = x => onChange(f.str ? String(x) : x);
  const step = d => put(clamp((isNaN(n) ? 0 : n) + d, min, max));
  const [text, setText] = useState(null);
  return (
    <div className="lk-num">
      <button onClick={() => step(-1)} aria-label="−1">−</button>
      <input inputMode={f.signed ? 'text' : 'numeric'} aria-label={f.label} value={text ?? (isNaN(n) ? '' : f.signed ? numMod(n) : n)}
        onFocus={e => { const el = e.target; setText(el.value); setTimeout(() => el.setSelectionRange(0, 99), 0); }}
        onChange={e => { setText(e.target.value); const x = parseInt(e.target.value.replace('−', '-')); if (!isNaN(x)) put(clamp(x, min, max)); else if (f.str) onChange(''); }}
        onBlur={() => setText(null)}/>
      <button onClick={() => step(1)} aria-label="+1">+</button>
    </div>
  );
}

/* Duże pole tekstu z formatowaniem i własnym „Cofnij" */
function LongField({ f, value, onChange, X, big, onBig, autoFocus }) {
  const ref = useRef(null);
  const history = useRef([]);
  const [canUndo, setCanUndo] = useState(false);
  const text = value || '';
  const remember = () => {
    const h = history.current, last = h[h.length - 1];
    if (last?.v !== text && (!last || Date.now() - last.at > 900)) { h.push({ v: text, at: Date.now() }); if (h.length > 60) h.shift(); setCanUndo(true); }
  };
  const set = (v, sel) => {
    onChange(v);
    if (sel) requestAnimationFrame(() => { ref.current?.focus(); ref.current?.setSelectionRange(sel[0], sel[1]); });
  };
  const wrap = mark => {
    const el = ref.current, a = el.selectionStart, b = el.selectionEnd;
    history.current.push({ v: text, at: 0 }); setCanUndo(true);
    set(text.slice(0, a) + mark + text.slice(a, b) + mark + text.slice(b), [a + mark.length, b + mark.length]);
  };
  const list = () => {
    const el = ref.current, a = text.lastIndexOf('\n', el.selectionStart - 1) + 1, b = el.selectionEnd;
    history.current.push({ v: text, at: 0 }); setCanUndo(true);
    const lines = text.slice(a, b).split('\n');
    const on = lines.every(l => l.startsWith('- '));
    const next = lines.map(l => (on ? l.slice(2) : `- ${l}`)).join('\n');
    set(text.slice(0, a) + next + text.slice(b), [a + next.length, a + next.length]);
  };
  const undo = () => { const h = history.current; let p = h.pop(); if (p?.v === text) p = h.pop(); if (p) onChange(p.v); setCanUndo(h.length > 0); };

  /* W formularzu pole rośnie z tekstem, w trybie dużym wypełnia okno */
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (big) { el.style.height = ''; return; }
    el.style.height = 'auto';
    el.style.height = `${Math.min(Math.max(el.scrollHeight + 2, 88), 300)}px`;
  }, [text, big]);

  const hold = e => e.preventDefault();   // przycisk nie zabiera kursora z pola
  return (
    <div className={`lk-long${big ? ' big' : ''}`}>
      <div className="lk-tools">
        <span className="lk-lab">{f.label}</span>
        <button onPointerDown={hold} onClick={() => wrap('**')} aria-label={X.edit_.bold}><b>B</b></button>
        <button onPointerDown={hold} onClick={() => wrap('*')} aria-label={X.edit_.italic}><i>I</i></button>
        <button onPointerDown={hold} onClick={list}>{X.edit_.list}</button>
        <button onPointerDown={hold} onClick={undo} disabled={!canUndo}>{X.edit_.undo}</button>
        {onBig && <button onClick={onBig}>{X.edit_.bigger}</button>}
      </div>
      <textarea ref={ref} data-no-autoresize value={text} aria-label={f.label} autoFocus={autoFocus}
        onChange={e => { remember(); onChange(e.target.value); }}/>
    </div>
  );
}

function TagsField({ value, onChange, X, lang, suggestions, text: t, onText: setT }) {
  const tags = value || [];
  const add = (x, keep) => { const c = canonTag(x.trim().toLowerCase()); if (c && !hasTag(tags, c)) onChange([...tags, c]); if (!keep) setT(''); };
  const rest = suggestions.filter(s => !hasTag(tags, s)).slice(0, 14);
  return (
    <div className="lk-tags">
      <div>{tags.map(x => <button key={x} className="lk-chip on" onClick={() => onChange(tags.filter(y => y !== x))}>{displayTag(x, lang)} <Icon name="close"/></button>)}</div>
      <form onSubmit={e => { e.preventDefault(); add(t); }}><input value={t} placeholder={X.edit_.newTag} aria-label={X.edit_.newTag} onChange={e => setT(e.target.value)}/><button type="submit" className="lk-btn" disabled={!t.trim()}>{X.edit_.addTag}</button></form>
      {rest.length > 0 && <div>{rest.map(x => <button key={x} className="lk-chip" onClick={() => add(x, true)}>+ {displayTag(x, lang)}</button>)}</div>}
    </div>
  );
}

function UsesField({ f, value, onChange, X }) {
  const u = { max: 0, used: 0, recharge: 'none', ...(value || {}) };
  const max = parseInt(u.max) || 0, left = Math.max(0, max - (parseInt(u.used) || 0));
  return (
    <div className="lk-uses">
      <label>{X.edit_.max}<NumberField f={{ label: X.edit_.max, max: 99 }} value={max} onChange={m => onChange({ ...u, max: m, used: Math.min(parseInt(u.used) || 0, m) })}/></label>
      {max > 0 && <label>{X.edit_.left}<NumberField f={{ label: X.edit_.left, max }} value={left} onChange={l => onChange({ ...u, used: max - l })}/></label>}
      {max > 0 && <div className="wide">{X.edit_.recharge}<div className="lk-opts">{f.options.map(([v, l]) => <button key={v} className={u.recharge === v ? 'on' : ''} onClick={() => onChange({ ...u, recharge: v })}>{l}</button>)}</div></div>}
    </div>
  );
}

function GoalsField({ value, onChange, X, text: t, onText: setT }) {
  const goals = value || [];
  const put = (i, patch) => onChange(goals.map((g, j) => (j === i ? { ...g, ...patch } : g)));
  const add = () => { if (t.trim()) onChange([...goals, { id: Date.now(), text: t.trim(), done: false }]); setT(''); };
  return (
    <div className="lk-goals">
      {goals.map((g, i) => (
        <div key={g.id ?? i}>
          <button className={`lk-check${g.done ? ' on' : ''}`} role="checkbox" aria-checked={!!g.done} aria-label={g.text} onClick={() => put(i, { done: !g.done })}><Icon name="check"/></button>
          <input value={g.text || ''} aria-label={`${X.goals} ${i + 1}`} onChange={e => put(i, { text: e.target.value })}/>
          <button className="lk-x" aria-label={X.edit_.remove} onClick={() => onChange(goals.filter((_, j) => j !== i))}><Icon name="close"/></button>
        </div>
      ))}
      <form onSubmit={e => { e.preventDefault(); add(); }}><input value={t} placeholder={X.goalPh} aria-label={X.addGoal} onChange={e => setT(e.target.value)}/><button className="lk-btn" type="submit">{X.addGoal}</button></form>
    </div>
  );
}

/* Wybór ryciny z biblioteki. value: undefined = rycina wpisu, id, "none" */
export function ArtPicker({ kind, entry, value, onChange, X, lang, pixel }) {
  const own = kind && artFor(kind, { ...entry, image: undefined }, pixel);
  const [group, setGroup] = useState('all');
  const list = library(pixel).filter(e => group === 'all' || e.kind === group);
  const order = kind && group === 'all' ? [...list].sort((a, b) => (b.kind === ART_KIND_FOR[kind]) - (a.kind === ART_KIND_FOR[kind])) : list;
  const current = value === 'none' ? null : (kind ? artFor(kind, { ...entry, image: value }, pixel)?.id : value) || null;
  return (
    <div className="lk-lib">
      <Seg value={group} label={X.edit_.engraving} onChange={setGroup} options={['all', ...artKinds(pixel)].map(k => [k, X.kinds[k]])}/>
      <div className="lk-lib-grid">
        {onChange && group === 'all' && <button className={`lk-card none${current ? '' : ' on'}`} onClick={() => onChange(own ? 'none' : undefined)}><span>{X.edit_.noEngraving}</span></button>}
        {order.map(a => {
          const on = current === a.id;
          const Tag = onChange ? 'button' : 'div';
          return (
            <Tag key={a.id} className={`lk-card${onChange && on ? ' on' : ''}`} onClick={onChange ? () => onChange(own?.id === a.id ? undefined : a.id) : undefined}>
              <Engraving art={a}/><b>{a[lang] || a.pl}</b><small>{onChange && on ? (own?.id === a.id ? X.edit_.auto : X.edit_.chosen) : X.kindOne[a.kind]}</small>
            </Tag>
          );
        })}
      </div>
    </div>
  );
}

function Field({ f, v, put, ctx, big, onBig, autoFocus }) {
  const { X, lang, pixel, data, kind, allTags, pend, setPend, artEntry } = ctx;
  const val = v[f.key];
  const set = x => put(f.key, x);
  const text = pend[f.key] || '', onText = t => setPend(p => ({ ...p, [f.key]: t, goalId: p.goalId || Date.now() }));
  const listId = f.suggest ? `lk-s-${f.suggest}` : undefined;
  if (f.type === 'long') return <LongField key={f.key} f={f} value={val} onChange={set} X={X} big={big} onBig={onBig} autoFocus={autoFocus}/>;
  return (
    <div className={`lk-field t-${f.type}`}>
      {f.type !== 'toggle' && <span className="lk-lab">{f.label}</span>}
      {f.type === 'text' && <input value={val ?? ''} placeholder={f.ph || ''} aria-label={f.label} list={listId} autoFocus={autoFocus} autoCapitalize="sentences" onChange={e => set(e.target.value)}/>}
      {f.type === 'text' && listId && <datalist id={listId}>{data[f.suggest].map(e => <option key={e.id} value={e.name}/>)}</datalist>}
      {f.type === 'date' && <input type="date" value={val || ''} aria-label={f.label} onChange={e => set(e.target.value)}/>}
      {f.type === 'choice' && (big ? <div className="lk-opts">{f.options.map(([o, l]) => <button key={o} className={(val ?? '') === o ? 'on' : ''} onClick={() => set(o)}>{l}</button>)}</div>
        : <span className="lk-select"><select value={val ?? ''} aria-label={f.label} onChange={e => set(e.target.value)}>{f.options.map(([o, l]) => <option key={o} value={o}>{l}</option>)}</select><Icon name="chevron-down"/></span>)}
      {f.type === 'number' && <NumberField f={f} value={val} onChange={set}/>}
      {f.type === 'toggle' && <Switch on={val} onChange={set} label={f.label}/>}
      {f.type === 'tags' && <TagsField value={val} onChange={set} X={X} lang={lang} suggestions={allTags} text={text} onText={onText}/>}
      {f.type === 'uses' && <UsesField f={f} value={val} onChange={set} X={X}/>}
      {f.type === 'goals' && <GoalsField value={val} onChange={set} X={X} text={text} onText={onText}/>}
      {f.type === 'image' && <ArtPicker kind={kind === 'sheet' ? 'char' : kind} entry={artEntry} value={val} onChange={set} X={X} lang={lang} pixel={pixel}/>}
    </div>
  );
}

export default function EditWindow({ edit, pid, T, X, lang, pixel, data, onSave, onDelete, onClose, toast }) {
  const { kind, entry, isNew, field } = edit;
  const key = draftKey(pid, kind, isNew ? 'new' : entry.id ?? 'x');
  const base = useMemo(() => {
    const v = { ...entry };
    fieldsOf(kind, v, T, X).forEach(f => { if (f.type === 'long' && v[f.key]) v[f.key] = restoreFlattened(v[f.key]); });
    return v;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [{ apply: restored, conflict: old }] = useState(() => openDraft(readDraft(key), base, isNew));
  const [conflict, setConflict] = useState(old);
  const [raw, setV] = useState(() => ({ ...base, ...(restored || {}) }));
  const [pend, setPend] = useState({});
  const v = useMemo(() => withPending(raw, pend), [raw, pend]);
  const [sure, setSure] = useState(false);
  const box = useViewport();
  const bodyRef = useRef(null);

  const fields = fieldsOf(kind, v, T, X);
  const changed = useMemo(() => Object.fromEntries([...new Set([...Object.keys(base), ...Object.keys(v)])].filter(k => !same(base[k], v[k])).map(k => [k, v[k]])), [base, v]);
  const dirty = Object.keys(changed).length > 0;
  const nameKey = NAME_KEY(kind);
  const valid = kind === 'sessions' || kind === 'sheet' || !!String(v[nameKey] || '').trim();

  const [cur, setCur] = useState(field || fields.find(f => f.main)?.key || fields[0].key);
  const [bigNew, setBigNew] = useState(null);
  const active = fields.find(f => f.key === cur) || fields[0];

  /* Nierozstrzygnięta część starego szkicu zostaje w nim, dopóki gracz nie wybierze */
  const draft = useMemo(() => {
    const d = packDraft(base, changed);
    return conflict ? { ...d, d: { ...conflict, ...d.d }, b: { ...Object.fromEntries(Object.keys(conflict).map(k => [k, '\u0000'])), ...d.b } } : dirty ? d : null;
  }, [base, changed, conflict, dirty]);
  useEffect(() => {
    const t = setTimeout(() => writeDraft(key, draft), 250);
    return () => clearTimeout(t);
  }, [key, draft]);
  /* Wyjście z aplikacji nie może zgubić ostatnich liter */
  const latest = useRef(null);
  useEffect(() => { latest.current = draft; });
  const closed = useRef(false);
  useEffect(() => {
    const flush = () => { if (!closed.current) writeDraft(key, latest.current); };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', flush);
    return () => { window.removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', flush); flush(); };
  }, [key]);

  const put = useCallback((k, x) => setV(o => ({ ...o, [k]: x })), []);
  const finish = () => { closed.current = true; writeDraft(key, null); };
  const save = () => { if (!valid) return; finish(); onSave(changed, v); onClose(); };
  const cancel = () => {
    finish();
    onClose();
    if (draft) toast(X.discarded, () => { writeDraft(key, draft); edit.reopen(); });
  };

  /* Pole w długim formularzu zawsze nad klawiaturą */
  useEffect(() => {
    const el = document.activeElement;
    if (el && bodyRef.current?.contains(el) && /INPUT|TEXTAREA|SELECT/.test(el.tagName)) el.scrollIntoView({ block: 'nearest' });
  }, [box.height]);
  const onFocus = e => { const el = e.target; if (/INPUT|TEXTAREA/.test(el.tagName)) setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 320); };

  const allTags = useMemo(() => {
    const own = [...new Set((data[kind] || []).flatMap(e => e.tags || []))];
    const std = kind === 'locations' ? T.UI.SUGGESTED_LOCATION_TAGS : T.UI.SUGGESTED_ACTION_TAGS;
    return [...own, ...std.filter(t => !hasTag(own, t))];
  }, [data, kind, T]);
  const artKind = kind === 'sheet' ? 'char' : kind;
  const artEntry = isNew ? v : { ...v, image: keepArt(artKind, base, { ...v, image: undefined }).image };
  const ctx = { X, lang, data, kind, allTags, pend, setPend, artEntry };
  const title = kind === 'sheet' ? X.edit_.title(entry.name || X.sheet) : isNew ? X.newTitle[kind] : X.edit_.title(String(v[nameKey] || base[nameKey] || '').trim() || X.session(entry.number ?? ''));
  const status = !valid ? X.edit_.nameNeeded : !dirty ? X.edit_.noChanges : restored && same(restored, changed) ? X.edit_.draftBack : X.edit_.draftSaved;
  const keyboard = box.height < window.innerHeight - 120;

  return (
    <Portal>
      <div className={`lk-edit${keyboard ? ' kb' : ''}`} role="dialog" aria-modal="true" aria-label={title} style={{ top: box.top, height: box.height }}>
        <header className="lk-bar">
          <button className="lk-btn" onClick={cancel}>{X.edit_.cancel}</button>
          <div><b>{title}</b><small>{status}</small></div>
          <button className="lk-btn main" onClick={save} disabled={!valid || (!dirty && !isNew)}>{X.edit_.save}</button>
        </header>
        {conflict && <div className="lk-clash" role="alert"><p><b>{X.edit_.clash}</b> {X.edit_.clashText(fields.filter(f => f.key in conflict).map(f => f.label).join(', '))}</p>
          <button className="lk-btn" onClick={() => setConflict(null)}>{X.edit_.keepNow}</button>
          <button className="lk-btn" onClick={() => { setV(o => ({ ...o, ...conflict })); setConflict(null); }}>{X.edit_.takeDraft}</button></div>}
        <div className={`lk-body ${isNew ? 'new' : 'one'}`} ref={bodyRef} onFocus={onFocus}>
          {isNew ? (bigNew ? (
            <div className="lk-main full">
              <button className="lk-link" onClick={() => setBigNew(null)}><Icon name="arrow-left"/> {X.edit_.smaller}</button>
              <Field f={fields.find(f => f.key === bigNew)} v={raw} put={put} ctx={ctx} big autoFocus/>
            </div>
          ) : <>
            <div className="lk-form">{fields.filter(f => f.type !== 'image').map(f => <Field key={f.key} f={f} v={raw} put={put} ctx={ctx} onBig={() => setBigNew(f.key)}/>)}</div>
            <div className="lk-side"><h3>{X.edit_.engraving}<small>{X.edit_.inLibrary(library(pixel).length)}</small></h3>
              <ArtPicker kind={kind} entry={artEntry} value={v.image} onChange={x => put('image', x)} X={X} lang={lang} pixel={pixel}/></div>
          </>) : <>
            <nav className="lk-fields">
              {fields.map(f => <button key={f.key} className={f.key === active.key ? 'on' : ''} onClick={() => setCur(f.key)}><span>{f.label}</span>
                <small>{f.type === 'image' ? (v.image === 'none' ? X.edit_.noEngraving : artFor(artKind, { ...artEntry, image: v.image ?? artEntry.image }, pixel)?.[lang] || X.edit_.noEngraving) : fieldValue(f, v, X)}</small></button>)}
              {onDelete && kind !== 'sheet' && <button className={`del${sure ? ' sure' : ''}`} onClick={() => { if (!sure) return setSure(true); finish(); onDelete(); onClose(); }}><span>{sure ? X.edit_.removeSure : X.edit_.remove}</span><Icon name="trash"/></button>}
            </nav>
            <div className="lk-main"><Field key={active.key} f={active} v={raw} put={put} ctx={ctx} big/></div>
          </>}
        </div>
      </div>
    </Portal>
  );
}
