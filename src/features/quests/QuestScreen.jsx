import { useState, memo } from 'react';
import { STATUS_CYCLE, QUEST_STATUS, QUEST_STATUSES } from '../../constants/enums.js';
import { useT } from '../../i18n/translations';
import { useScrollToEntity } from '../../hooks/useScrollToEntity';
import { useEntityList } from '../../hooks/useEntityList';
import ListToolbar from '../../shared/ListToolbar';
import EntityCard from '../../shared/EntityCard';
import EntityEditModal, { ChoiceChips, RichTextArea } from '../../shared/EntityEditModal';
import RichText from '../../shared/RichText';
import Icon from '../../shared/icons';
import { matchesSearch } from '../../utils/search';
import { plainText } from '../../utils/markdown';

const EMPTY_QUEST = { name:"", description:"", reward:"", status:QUEST_STATUS.ACTIVE, kroks:[] };
const STATUS_ACCENT = { active:"gold", completed:"green", failed:"red" };

/* Zadania (P35) — te same karty, pasek narzędzi i okno edycji co w pozostałych
   listach. Status (stuknięcie w plakietkę) i kroki zmienia się prosto w karcie. */
function QuestScreen({ quests, setQuests, openEntity }) {
  const T = useT();
  const Q = T.QUESTS;

  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  const { expanded, setExpanded, upd, toggle } = useEntityList(quests, setQuests);
  useScrollToEntity(openEntity, quests, setExpanded, { tab: "quests" });

  const saveQuest = quest => setQuests(q => quest.id
    /* Kroki edytuje się w karcie, nie w oknie — bierzemy zawsze aktualne */
    ? q.map(x => x.id === quest.id ? { ...quest, kroks: x.kroks } : x)
    : [...q, { ...quest, id: Date.now() }]);
  const del      = id => setQuests(q => q.filter(x => x.id !== id));
  const cycle    = quest => upd(quest.id, "status", STATUS_CYCLE[quest.status] ?? QUEST_STATUS.ACTIVE);
  const setSteps = (id, fn) => setQuests(q => q.map(x => x.id === id ? { ...x, kroks: fn(x.kroks || []) } : x));
  const addStep  = id => setSteps(id, k => [...k, { id: Date.now(), text:"", done:false }]);
  const updStep  = (id, sid, f, v) => setSteps(id, k => k.map(s => s.id === sid ? { ...s, [f]: v } : s));
  const delStep  = (id, sid) => setSteps(id, k => k.filter(s => s.id !== sid));

  const label   = status => T.LABELS.questStatus[status] || status;
  const visible = quests.filter(q => matchesSearch(search,
    [q.name, plainText(q.description), q.reward, label(q.status), ...(q.kroks || []).map(s => s.text)]));

  return (
    <>
      <ListToolbar
        search={search} onSearch={setSearch}
        onAdd={() => setEditing({ item: { ...EMPTY_QUEST }, isNew: true })} addLabel={T.LIST.add}
        summary={[Q.count(quests.length), T.LIST.shown(visible.length, quests.length)].filter(Boolean).join(" · ")}/>

      {quests.length === 0 && <div className="card empty-state">{Q.empty}</div>}
      {quests.length > 0 && visible.length === 0 && <div className="card empty-state">{T.LIST.noResults}</div>}

      <div className="entity-grid">
        {QUEST_STATUSES.flatMap(status => {
          const group = visible.filter(q => q.status === status);
          if (!group.length) return [];
          return [
            <div key={status} className="sect-divider">{label(status)} ({group.length})</div>,
            ...group.map(quest => {
              const steps = quest.kroks || [];
              return (
                <EntityCard key={quest.id} id={quest.id} icon="quest" title={quest.name}
                  accent={STATUS_ACCENT[status]}
                  open={!!expanded[quest.id]} onToggle={() => toggle(quest.id)}
                  onEdit={() => setEditing({ item: quest, isNew: false })}
                  meta={<>
                    <button className={`quest-status ${status}`} onClick={() => cycle(quest)}
                      aria-label={`${Q.changeStatus}: ${label(status)}`} title={Q.changeStatus}>{label(status)}</button>
                    {steps.length > 0 && <span className="meta-stat">{Q.steps(steps.filter(s => s.done).length, steps.length)}</span>}
                    {quest.reward && <span className="meta-sub">{Q.reward} {quest.reward}</span>}
                  </>}
                  preview={quest.description ? plainText(quest.description) : null}>
                  <RichText text={quest.description}/>
                  <div className="quest-steps">
                    {steps.map(step => (
                      <div key={step.id} className={`quest-step${step.done ? " done" : ""}`}>
                        <button className="quest-check" role="checkbox" aria-checked={!!step.done} aria-label={step.text || Q.stepPh}
                          onClick={() => updStep(quest.id, step.id, "done", !step.done)}>
                          <span className="quest-box">{step.done && <Icon name="check" size="1em"/>}</span>
                        </button>
                        <input className="quest-step-text" value={step.text} placeholder={Q.stepPh} aria-label={Q.stepPh}
                          onChange={e => updStep(quest.id, step.id, "text", e.target.value)}/>
                        <button className="ecard-act" aria-label={Q.deleteStep} title={Q.deleteStep}
                          onClick={() => delStep(quest.id, step.id)}><Icon name="close"/></button>
                      </div>
                    ))}
                    <button className="hj-btn quest-add-step" onClick={() => addStep(quest.id)}>
                      <Icon name="plus" size="1em"/> {Q.addStep}
                    </button>
                  </div>
                </EntityCard>
              );
            }),
          ];
        })}
      </div>

      {editing && (
        <EntityEditModal kind="quests" initial={editing.item} isNew={editing.isNew} textFields={["description"]}
          onSave={saveQuest} onDelete={() => del(editing.item.id)} onClose={() => setEditing(null)}>
          {(d, set) => <>
            <ChoiceChips label={Q.status} value={d.status} onChange={v => set("status", v)}
              options={QUEST_STATUSES.map(s => ({ value:s, label:label(s) }))}/>
            <RichTextArea label={T.LIST.description} value={d.description} placeholder={Q.descPh} onChange={v => set("description", v)}/>
            <label className="form-field">
              <span className="form-label">{Q.rewardLabel}</span>
              <input className="g-input" value={d.reward || ""} placeholder={Q.rewardPh} onChange={e => set("reward", e.target.value)}/>
            </label>
          </>}
        </EntityEditModal>
      )}
    </>
  );
}
export default memo(QuestScreen);
