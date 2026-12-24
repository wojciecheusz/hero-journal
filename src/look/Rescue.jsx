import { useEffect, useState } from 'react';
import Icon from '../shared/icons';
import { formatDay } from '../utils/dates';
import { listBackups, renamedCopy } from '../utils/backups';
import { rowOf } from './model';
import { keepArt } from './art';
import { Sheet } from './Panels';

const isoDay = at => new Date(at).toLocaleDateString('sv-SE');
const hour = at => new Date(at).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });

/* Wpisy usunięte na tym urządzeniu */
export function TrashView({ T, X, lang, items, onRestore, onClose }) {
  const R = X.rescue;
  return (
    <Sheet title={R.trash} onClose={onClose} X={X} className="full">
      <p className="lk-note">{items.length ? R.trashNote : R.trashEmpty}</p>
      {items.map(({ kind, entry, at }) => {
        const r = kind === 'sessions' ? { icon: 'book-open', tone: 'blue', name: (entry.title || '').trim() || X.session(entry.number) } : rowOf(kind, entry, T);
        return <div key={`${kind}${entry.id}`} className="lk-line lk-resc"><span className={`t-${r.tone}`}><Icon name={r.icon} size={24} color="currentColor"/></span>
          <div><b>{r.name}</b><small>{{ ...X.tabs, quests: X.nav.quests, sessions: X.nav.sessions }[kind]}, {R.deletedOn(formatDay(isoDay(at), lang))}</small></div>
          <button className="lk-btn" onClick={() => onRestore(kind, entry)}>{R.restore}</button></div>;
      })}
    </Sheet>
  );
}

function download(copy) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([copy.json], { type: 'application/json' }));
  a.download = `hj_backup_${copy.name.replace(/[^\wÀ-ž]/g, '_')}_${copy.day}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* Kopie robione same raz dziennie oraz przed wyczyszczeniem i usunięciem bohatera */
export function BackupsView({ X, lang, onLoad, onClose }) {
  const R = X.rescue;
  const [list, setList] = useState(null);
  useEffect(() => { let on = true; listBackups().then(l => on && setList(l)).catch(() => on && setList([])); return () => { on = false; }; }, []);
  return (
    <Sheet title={R.backups} onClose={onClose} X={X} className="full">
      <p className="lk-note">{list && !list.length ? R.backupsEmpty : R.backupsNote}</p>
      {(list || []).map(c => (
        <div key={c.key} className="lk-line lk-resc"><span className="t-gold"><Icon name={c.why === 'day' ? 'scroll' : 'warning'} size={24} color="currentColor"/></span>
          <div><b>{formatDay(c.day, lang)}, {hour(c.at)}</b><small>{c.name}, {X.levelN(c.level)}, {R.entries(c.entries)}{c.why !== 'day' && `. ${R.why[c.why]}`}</small></div>
          <button className="lk-btn" onClick={() => download(c)}>{R.file}</button>
          <button className="lk-btn" onClick={() => onLoad(renamedCopy(c.json, R.suffix(c.day.split('-').reverse().slice(0, 2).join('.')), (a, b) => keepArt('char', a, b)))}>{R.load}</button></div>))}
    </Sheet>
  );
}
