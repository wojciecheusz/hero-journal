import { useContext, useMemo } from 'react';
import { LinksContext } from './LinksContext';
import { splitByLinks, sessionsMentioning } from '../utils/entityLinks';
import { useT, useLang } from '../i18n/translations';
import { formatDay } from '../utils/dates';
import Icon from './icons';

const isSelf = (entity, self) => self && entity.tab === self.tab && entity.name === self.name;

/* Tekst z linkami do wpisów. `self` = wpis, w którym tekst stoi (nie linkuje do samego siebie). */
export function LinkedText({ text, self }) {
  const links = useContext(LinksContext);
  const parts = useMemo(() => splitByLinks(text, links?.matcher), [text, links?.matcher]);
  return parts.map((part, i) => {
    if (typeof part === "string") return part;
    if (isSelf(part.entity, self)) return part.text;
    const { type, tab, name } = part.entity;
    return (
      /* Bez stopPropagation stuknięcie w link włączało też edycję notatki pod spodem */
      <span key={i} className={`entity-link entity-link-${type}`} title={name}
        onClick={e => { e.stopPropagation(); links.onNavigate(tab, name); }}>
        {part.text}
      </span>
    );
  });
}

/* Sesje z Kroniki, w których pada nazwa wpisu */
export function Mentions({ self }) {
  const links = useContext(LinksContext);
  const T = useT();
  const lang = useLang();
  const { tab, name } = self;
  const found = useMemo(() => links ? sessionsMentioning(links.sessions, links.matcher, { tab, name }) : [], [links, tab, name]);
  if (!found.length) return null;
  return (
    <div className="mentions">
      <span className="form-label">{T.LIST.mentions}</span>
      <div className="mentions-list">
        {found.map(s => (
          <button key={s.id} className="mention" onClick={() => links.onNavigate("sessions", s.title, s.id)}>
            <Icon name="book-open"/>
            <span>{s.title?.trim() || `#${s.number}`}</span>
            {s.date && <small>{formatDay(s.date, lang)}</small>}
          </button>
        ))}
      </div>
    </div>
  );
}
