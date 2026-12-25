import { useEffect, useRef, useState } from 'react';
import { Portal, Modal } from '../shared/Overlay';
import { useEscape } from '../hooks/useEscape';
import Icon from '../shared/icons';
import { displayTag } from '../utils/tags';
import { SPELL_SLOT_LABELS, STAT_KEYS } from '../constants/gameConstants';
import { STYLES, MODES, ANIMS, ARTS, CLASSIC } from './useLook';
import { library, decor } from './art';
import { Seg, ArtPicker } from './EditWindow';

export function Toast({ toast, X, onClose }) {
  if (!toast) return null;
  return <Portal><div className="lk-toast" role="status"><span>{toast.text}</span>{toast.undo && <button onClick={() => { toast.undo(); onClose(); }}>{toast.label || X.undo}</button>}</div></Portal>;
}

export function Sheet({ title, onClose, X, children, className = '' }) {
  useEscape(onClose);
  return (
    <Portal>
      <div className="lk-scrim" onClick={onClose}/>
      <section className={`lk-panel ${className}`} role="dialog" aria-modal="true" aria-label={title}>
        <header><h2>{title}</h2><button className="lk-close" onClick={onClose} aria-label={X.close}><Icon name="close"/></button></header>
        <div className="lk-scroll">{children}</div>
      </section>
    </Portal>
  );
}

const H = ({ children, end }) => <h3 className="lk-h"><span>{children}</span><i/>{end}</h3>;
const Line = ({ title, note, children }) => <div className="lk-line"><div><b>{title}</b>{note && <small>{note}</small>}</div>{children}</div>;

export function SettingsView({ T, X, lang, look, setLook, hero, api, onClose }) {
  const S = X.settings;
  const file = useRef(null);
  const [error, setError] = useState(false);
  const run = fn => () => { onClose(); fn(); };
  const load = e => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    f.text().then(t => { api.onImport(t); onClose(); }).catch(() => setError(true));
  };
  return (
    <Sheet title={S.title} onClose={onClose} X={X} className="full">
      <div className="lk-cols">
        <div>
          <H>{S.style}</H>
          <div className="lk-styles">{STYLES.map(s => (
            <button key={s} className={look.style === s ? 'on' : ''} aria-pressed={look.style === s} onClick={() => setLook({ style: s })}>
              <img src={decor(`styl-${s}`)} alt=""/><span>{S.styles[s]}</span></button>))}</div>
          <H>{S.mode}</H>
          <Seg value={look.mode} label={S.mode} options={MODES.map(m => [m, S.modes[m]])} onChange={mode => setLook({ mode })}/>
          <H>{S.art}</H>
          <Seg value={look.art} label={S.art} options={ARTS.map(a => [a, S.arts[a]])} onChange={art => setLook({ art })}/>
          <H>{S.anim}</H>
          <Seg value={look.anim} label={S.anim} options={ANIMS.map(m => [m, S.anims[m]])} onChange={anim => setLook({ anim })}/>
          <p className="lk-note">{S.animNote}</p>
          <H>{S.library}</H>
          <Line title={S.libraryN(library(look.art === 'pixel').length)} note={S.libraryNote}><button className="lk-btn" onClick={api.openLibrary}>{S.browse}</button></Line>
          <H>{S.old}</H>
          <Line title={S.old} note={S.oldNote}><button className="lk-btn" onClick={run(() => setLook({ style: CLASSIC }))}>{S.oldBtn}</button></Line>
        </div>
        <div>
          <H>{S.hero}</H>
          <Line title={hero.name} note={hero.classLabel}><button className="lk-btn" onClick={run(api.changeHero)}>{S.change}</button></Line>
          <Line title={S.lang}><Seg value={lang} label={S.lang} options={[['pl', 'Polski'], ['en', 'English']]} onChange={l => l !== lang && api.toggleLanguage()}/></Line>
          <H>{S.account}</H>
          {api.user && api.onCloudRefresh && <Line title={S.sync} note={S.syncNote}><button className="lk-btn" onClick={run(api.onCloudRefresh)}>{S.syncBtn}</button></Line>}
          <Line title={S.exp} note={S.expNote}><button className="lk-btn main" onClick={api.onExport}>{S.expBtn}</button></Line>
          <Line title={S.imp} note={error ? <em className="bad">{T.UI.importError}</em> : S.impNote}><button className="lk-btn" onClick={() => file.current.click()}>{S.impBtn}</button></Line>
          <input ref={file} type="file" accept=".json,application/json" hidden onChange={load}/>
          <Line title={X.rescue.backups} note={X.rescue.backupsShort}><button className="lk-btn" onClick={api.openBackups}>{S.browse}</button></Line>
          <Line title={X.rescue.trash} note={X.rescue.trashN(api.trashN)}><button className="lk-btn" disabled={!api.trashN} onClick={api.openTrash}>{S.browse}</button></Line>
          <H>{X.share.title}</H>
          <Line title={X.share.msg} note={X.share.msgNote}><button className="lk-btn" disabled={!api.story} onClick={api.shareStory}>{X.share.send}</button></Line>
          <Line title={X.share.file} note={X.share.fileNote}><button className="lk-btn" disabled={!api.story} onClick={api.saveStory}>{X.share.make}</button></Line>
          {api.user && api.onLogout && <Line title={S.google} note={S.logged}><button className="lk-btn" onClick={run(api.onLogout)}>{S.logout}</button></Line>}
          <H>{S.danger}</H>
          <Line title={S.reset} note={S.resetNote}><button className="lk-btn bad" onClick={run(api.openReset)}>{S.resetBtn}</button></Line>
          <p className="lk-note">{S.credits}: <a href="https://game-icons.net" target="_blank" rel="noopener noreferrer">game-icons.net</a> (Lorc, Delapouite {T.UI.andOthers}), <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a></p>
        </div>
      </div>
    </Sheet>
  );
}

/* Każda nowość ma przycisk, który od razu ją otwiera */
export function NewsView({ X, onSeen, onGo, onClose }) {
  const seen = useRef(onSeen);
  useEffect(() => { seen.current(); }, []);
  return (
    <Sheet title={X.news.title} onClose={onClose} X={X} className="side">
      <ul className="lk-news">{X.news.list.map(([t, d, to, page]) => <li key={t}><div><b>{t}</b><p>{d}</p></div>{to && <button className="lk-btn" onClick={() => onGo(to, page)} aria-label={`${X.news.show}: ${t}`}>{X.news.show}</button>}</li>)}</ul>
    </Sheet>
  );
}

export function HelpView({ X, nav, fresh, onNews, onClose }) {
  const [cur, setCur] = useState(nav);
  const [pick, setPick] = useState(false);
  const items = [...X.help[cur], ...X.help.common];
  return (
    <Sheet title={X.help.title(X.nav[cur])} onClose={onClose} X={X} className="side">
      <button className={`lk-btn block${fresh ? ' main' : ''}`} onClick={onNews}>{X.news.title}</button>
      <ol className="lk-help">{items.map(([t, d], i) => <li key={t}><i>{i + 1}</i><div><b>{t}</b><p>{d}</p></div></li>)}</ol>
      {pick ? <div className="lk-opts center">{Object.entries(X.nav).map(([k, l]) => <button key={k} className={k === cur ? 'on' : ''} onClick={() => { setCur(k); setPick(false); }}>{l}</button>)}</div>
        : <button className="lk-btn block" onClick={() => setPick(true)}>{X.help.others}</button>}
    </Sheet>
  );
}

export const LibraryView = ({ X, lang, pixel, onClose }) => (
  <Sheet title={X.settings.library} onClose={onClose} X={X} className="full"><p className="lk-note">{X.settings.libraryNote}</p><ArtPicker X={X} lang={lang} pixel={pixel}/></Sheet>
);

export function ArtChange({ X, lang, pixel, kind, entry, onPick, onClose }) {
  return <Sheet title={X.edit_.engraving} onClose={onClose} X={X} className="full"><ArtPicker X={X} lang={lang} pixel={pixel} kind={kind} entry={entry} value={entry.image} onChange={x => { onPick(x); onClose(); }}/></Sheet>;
}

export function FilterView({ X, lang, groups, value, onChange, count, onClose }) {
  const flip = v => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v]);
  return (
    <Sheet title={X.filters} onClose={onClose} X={X} className="side left">
      {groups.map(g => <div key={g.title}><H>{g.title}</H><div className="lk-opts">{g.options.map(o => <button key={o.v} className={value.includes(o.v) ? 'on' : ''} aria-pressed={value.includes(o.v)} onClick={() => flip(o.v)}>{o.tag ? displayTag(o.label, lang) : o.label} <small>{o.n}</small></button>)}</div></div>)}
      <div className="lk-foot"><button className="lk-btn" disabled={!value.length} onClick={() => onChange([])}>{X.clear}</button><button className="lk-btn main" onClick={onClose}>{X.show} ({count})</button></div>
    </Sheet>
  );
}

/* Karta postaci: historia, cechy, biegłości, wygląd */
export function HeroSheet({ T, X, char, onEdit, onDetails, onArt, onClose }) {
  const C = T.CHAR;
  const block = (label, text, field) => <button key={label} className="lk-block" onClick={() => onEdit(field)}><b>{label}</b><p className={text ? '' : 'dim'}>{text || X.edit_.empty}</p></button>;
  const look = [[C.race, char.race], [C.background, char.background], [C.alignment, char.alignment], ...['age', 'height', 'weight', 'eyes', 'skin', 'hair'].map(k => [C[k], char.appearance?.[k]])];
  return (
    <Sheet title={char.name || X.sheet} onClose={onClose} X={X} className="full">
      <div className="lk-cols even">
        <div>
          <H>{C.notesTitle}</H>
          {block(C.backstory, char.backstory, 'backstory')}{block(C.personalNotes, char.personalNotes, 'personalNotes')}
        </div>
        <div>
          <H end={<><button className="lk-btn" onClick={onArt}>{X.heroSheet.change}</button><button className="lk-btn" onClick={onDetails}>{X.heroSheet.edit}</button></>}>{X.heroSheet.details}</H>
          <dl className="lk-dl">{look.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{String(v ?? '').trim() || '—'}</dd></div>)}</dl>
          <H>{C.personalityTitle}</H>
          {[['personality', C.persTraits], ['ideals', C.ideals], ['bonds', C.bonds], ['flaws', C.flaws]].map(([k, l]) => block(l, char.traits?.[k], `traits.${k}`))}
          <H>{C.profTitle}</H>
          {[['weapons', C.weapons], ['armor', C.armor], ['languages', C.languages], ['tools', C.tools]].map(([k, l]) => block(l, char.proficiencies?.[k], `proficiencies.${k}`))}
        </div>
      </div>
    </Sheet>
  );
}

/* Komórki czarów i cecha rzucania */
export function SlotsModal({ T, X, char, setChar, openPad, onClose }) {
  const set = (lv, patch) => setChar(c => ({ ...c, spellSlots: { ...(c.spellSlots || {}), [lv]: { max: 0, used: 0, ...(c.spellSlots || {})[lv], ...patch } } }));
  return (
    <Modal title={X.slots} onClose={onClose} closeLabel={X.close}>
      <div className="lk-slots">
        {SPELL_SLOT_LABELS.map(lv => {
          const s = { max: 0, used: 0, ...(char.spellSlots || {})[lv] };
          const max = parseInt(s.max) || 0, used = Math.min(max, parseInt(s.used) || 0);
          return (
            <div key={lv}><span>{T.LABELS.spellLevel[lv]}</span>
              <div className="lk-pips">{Array.from({ length: Math.min(max, 12) }, (_, i) => <button key={i} className={i < max - used ? 'on' : ''} aria-label={`${i + 1}`} onClick={() => set(lv, { used: i < max - used ? max - i : max - i - 1 })}><i/></button>)}</div>
              <button className="lk-btn" onClick={e => openPad(e, { title: T.LABELS.spellLevel[lv], value: max, max: 12, onSet: m => set(lv, { max: m, used: Math.min(used, m) }) })}>{X.slotsLeft(max - used, max)}</button></div>
          );
        })}
        <div><span>{T.SPELLS.castingAbility}</span><div className="lk-opts">{STAT_KEYS.map(k => <button key={k} className={(char.spellcastingAbility || 'INT') === k ? 'on' : ''} onClick={() => setChar(c => ({ ...c, spellcastingAbility: k }))}>{T.CHAR.statAbbr[k]}</button>)}</div></div>
      </div>
    </Modal>
  );
}
