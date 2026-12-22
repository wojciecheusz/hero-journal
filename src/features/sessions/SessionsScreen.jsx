import { useState, useMemo, memo } from 'react';
import { LEGEND_ITEMS } from '../../constants/gameConstants';
import { EntityLinkedText } from '../../shared/ui';
import { buildLinkMatcher, linkableEntities } from '../../utils/entityLinks';
import { useT, useLang } from '../../i18n/translations';
import ListToolbar from '../../shared/ListToolbar';
import EntityCard from '../../shared/EntityCard';
import Icon from '../../shared/icons';
import { matchesSearch } from '../../utils/search';
import { plainText } from '../../utils/markdown';
import { formatDay } from '../../utils/dates';

const today = () => new Date().toISOString().slice(0, 10);

/* Kronika (P35) — te same karty i pasek narzędzi co w pozostałych listach.
   Edycja zostaje W KARCIE i zapisuje się na bieżąco (nie w oknie z „Zapisz"),
   bo notatki powstają w trakcie gry i nie mogą zginąć przy zamknięciu okna. */
function SessionsScreen({ sessions, setSessions, npcs, locations, quests, inventory, skills, onNavigate }) {
  const T = useT();
  const lang = useLang();
  const S = T.SESSIONS;

  const [openIds, setOpenIds] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const [search, setSearch] = useState('');
  const matcher = useMemo(() => buildLinkMatcher(linkableEntities(npcs, locations, quests, inventory, skills)),
    [npcs, locations, quests, inventory, skills]);

  const startEdit = id => { setConfirmDel(false); setEditingId(id); };
  const stopEdit  = () => { setConfirmDel(false); setEditingId(null); };
  const addSesja = () => {
    const e = { id: Date.now(), number: sessions.length + 1, date: today(), title: `#${sessions.length + 1}`, notes: "" };
    setSessions(s => [e, ...s]);
    setSearch('');
    setOpenIds(o => ({ ...o, [e.id]: true }));
    startEdit(e.id);
  };
  const upd = (id, f, v) => setSessions(s => s.map(x => x.id === id ? { ...x, [f]: v } : x));
  const del = id => { setSessions(s => s.filter(x => x.id !== id)); stopEdit(); };
  const toggle = id => { setOpenIds(o => ({ ...o, [id]: !o[id] })); if (editingId === id) stopEdit(); };

  const counts = { npc: npcs.length, location: locations.length, quest: quests.length, inventory: inventory.length, skill: skills.length };
  const legend = LEGEND_ITEMS.filter(li => counts[li.type]);
  /* Edytowany wpis nie znika z listy, gdy zmiana tytułu przestaje pasować do wyszukiwania */
  const visible = sessions.filter(s => s.id === editingId
    || matchesSearch(search, [s.title, s.date, formatDay(s.date, lang), plainText(s.notes)]));

  return (
    <>
      <ListToolbar
        search={search} onSearch={setSearch}
        onAdd={addSesja} addLabel={S.add}
        summary={[S.count(sessions.length), T.LIST.shown(visible.length, sessions.length)].filter(Boolean).join(" · ")}/>

      {sessions.length > 0 && legend.length > 0 && (
        <div className="sess-legend">
          <span>{S.legendHint}</span>
          {legend.map(li => (
            <span key={li.type} className="sess-legend-item">
              <span className="legend-dot" style={{ background: li.border }}/>{S.legend?.[li.type]}
            </span>
          ))}
        </div>
      )}

      {sessions.length === 0 && <div className="card empty-state">{S.empty}</div>}
      {sessions.length > 0 && visible.length === 0 && <div className="card empty-state">{T.LIST.noResults}</div>}

      <div className="entity-grid">
        {visible.map(sess => {
          const open = !!openIds[sess.id];
          const editing = open && editingId === sess.id;
          return (
            <EntityCard key={sess.id} id={sess.id} icon="book-open" title={sess.title || `#${sess.number}`}
              open={open} onToggle={() => toggle(sess.id)}
              onEdit={editing ? null : () => startEdit(sess.id)}
              meta={<>
                <span className="meta-badge">#{String(sess.number).padStart(2, "0")}</span>
                {sess.date && <span className="meta-sub">{formatDay(sess.date, lang)}</span>}
              </>}
              preview={sess.notes ? plainText(sess.notes) : null}>
              {editing ? (
                <>
                  <div className="sess-fields">
                    <label className="form-field">
                      <span className="form-label">{S.title}</span>
                      <input className="g-input edit-name" value={sess.title} onChange={e => upd(sess.id, "title", e.target.value)}/>
                    </label>
                    <label className="form-field">
                      <span className="form-label">{S.date}</span>
                      <span className="g-input sess-date">
                        <input type="date" value={sess.date} onChange={e => upd(sess.id, "date", e.target.value)}/>
                      </span>
                    </label>
                  </div>
                  <textarea className="g-textarea" rows={8} autoFocus aria-label={T.LIST.notes}
                    placeholder={S.notesPh}
                    value={sess.notes} onChange={e => upd(sess.id, "notes", e.target.value)}/>
                  <div className="ecard-foot">
                    <button className={`hj-btn danger edit-delete${confirmDel ? " confirm" : ""}`}
                      onClick={() => confirmDel ? del(sess.id) : setConfirmDel(true)}>
                      <Icon name="warning" size="1em"/> {confirmDel ? T.LIST.deleteConfirm : T.LIST.delete}
                    </button>
                    <span className="foot-spacer"/>
                    <button className="hj-btn primary" onClick={stopEdit}><Icon name="check" size="1em"/> {S.done}</button>
                  </div>
                </>
              ) : (
                <div className="sess-rendered" data-placeholder={S.emptyNote} onClick={() => startEdit(sess.id)}>
                  {sess.notes ? <EntityLinkedText text={sess.notes} matcher={matcher} onNavigate={onNavigate}/> : null}
                </div>
              )}
            </EntityCard>
          );
        })}
      </div>
    </>
  );
}
export default memo(SessionsScreen);
