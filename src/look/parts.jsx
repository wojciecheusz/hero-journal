import RichText from '../shared/RichText';
import { LinkedText } from '../shared/Links';
import Icon from '../shared/icons';
import Engraving from './Engraving';

/* Drobne elementy wspólne dla trzech stylów (bez własnego wyglądu) */
export const Ic = ({ n, s = 20, className }) => <Icon name={n} size={s} color="currentColor" className={className}/>;

export const PinIcon = ({ on, s = 19 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="M8 3 H16 L15 10 L18.5 14 H5.5 L9 10 Z M12 14 V21"/></svg>;
export const EditIcon = ({ s = 19 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M4 20 L5 15.5 L16 4.5 L19.5 8 L8.5 19 Z M14 6.5 L17.5 10"/></svg>;
export const SearchIcon = ({ s = 19 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 L21 21"/></svg>;
export const QuillIcon = ({ s = 23 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 3.5 C13 3.5 7.5 8.5 7 16 C14.5 15.5 20 10.5 20.5 3.5 Z M15 9 C10 13 6 17.5 3.5 21 M11.5 12.2 V8.6 M9.6 14 H13.4"/></svg>;
export const HelpIcon = ({ s = 23 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.4 a2.8 2.8 0 1 1 4.3 2.4 c-1.1 .7 -1.6 1.1 -1.6 2.3 M12 17.2 v.1"/></svg>;
const TEETH = Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a); return `M${12 + 7 * c} ${12 + 7 * s}L${12 + 9.6 * c} ${12 + 9.6 * s}`; }).join('');
export const GearIcon = ({ s = 23 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="6.6" strokeWidth="1.7"/><circle cx="12" cy="12" r="2.3" strokeWidth="1.7"/><path d={TEETH} strokeWidth="3.2"/></svg>;

/* Znacznik biegłości: puste kółko, pełne kółko, romb */
export function Mark({ state, s = 14 }) {
  return (
    <svg width={s} height={s} viewBox="0 0 14 14" aria-hidden="true" className={`mk ${state}`}>
      {state === 'exp' ? <path d="M7 .6 L13.4 7 L7 13.4 L.6 7 Z M7 4.6 L4.6 7 L7 9.4 L9.4 7 Z" fillRule="evenodd" fill="currentColor"/>
        : <circle cx="7" cy="7" r="5" fill={state === 'prof' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" opacity={state === 'none' ? 0.6 : 1}/>}
    </svg>
  );
}

/* Wiersz rzutu obronnego / umiejętności: znacznik zmienia biegłość, wartość otwiera klawiaturę */
export const ProfRow = ({ l, T, children }) => (
  <div className={`prow ${l.state}${l.manual ? ' manual' : ''}`}>
    <button className="prow-m" onClick={l.cycle} aria-label={`${l.label}: ${T.CHAR.profState[l.state]}`}><Mark state={l.state}/><span>{l.label}</span></button>
    {children}
    <button className="prow-v" onClick={l.edit} aria-label={`${l.label} ${l.text}`}>{l.text}</button>
  </div>
);

export const Search = ({ v }) => (
  <label className="search"><SearchIcon/><input type="search" enterKeyHint="search" value={v.query} placeholder={v.X.search} aria-label={v.X.search} onChange={e => v.setQuery(e.target.value)}/>
    {v.query && <button onClick={() => v.setQuery('')} aria-label={v.X.clear}><Ic n="close" s={17}/></button>}</label>
);
const MapIcon = ({ s = 22 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 12 L5 5.5 M12 12 L19.5 7 M12 12 L17 19 M12 12 L5.5 17.5"/><circle cx="12" cy="12" r="3.1" fill="currentColor"/><circle cx="4.8" cy="5.2" r="2"/><circle cx="19.6" cy="6.8" r="2"/><circle cx="17.2" cy="19.2" r="2"/><circle cx="5.2" cy="17.8" r="2"/></svg>;
export const FilterBtn = ({ v }) => <><button className={`filt${v.filterCount ? ' on' : ''}`} disabled={!v.total} onClick={v.openFilter}>{v.X.filters}{v.filterCount > 0 && ` (${v.filterCount})`}</button>
  {v.nav === 'world' && <button className="filt mapb" onClick={() => v.open('map')} aria-label={v.X.map.title} title={v.X.map.title}><MapIcon/></button>}</>;

/* Pusta karta: przy pustej liście zaprasza do pierwszego wpisu */
export const NoCard = ({ v, btn }) => (v.total ? <p className="none pad">{v.list && !v.list.shown ? v.X.nothing : v.X.noSel}</p>
  : <div className="nocard"><p>{v.X.empty[v.kind]}</p><small>{v.X.first}</small><button className={btn} onClick={v.add}>+ {v.X.addKind[v.kind]}</button></div>);

/* Teksty karty: pola krótkie i opisy z linkami */
export function Texts({ d, X }) {
  if (!d.texts.length && !d.fields?.length) return <button className="notext" onClick={() => d.edit()}>{X.noText}</button>;
  return <>
    {d.fields?.length > 0 && <dl className="lk-meta">{d.fields.map(([k, t]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd><LinkedText text={t} self={d.self}/></dd></div>)}</dl>}
    {d.texts.map((t, i) => <div key={i} className="txt">{t.title && <h3 className="lk-sub">{t.title}</h3>}<RichText text={t.text} self={d.self}/></div>)}
  </>;
}
export const Tags = ({ d }) => (d.entry.tags?.length ? <p className="tagline">{d.entry.tags.join(', ')}</p> : null);

/* Rycina na karcie; dotknięcie otwiera bibliotekę */
export const CardArt = ({ d, X, className = '', variant, art = d.art, icon = d.row.icon, onClick = d.changeArt }) => (
  <button className={`art ${className}`} onClick={onClick} aria-label={X.edit_.engraving}><Engraving key={art?.id || 'x'} art={art} icon={icon} live variant={variant}/></button>
);
