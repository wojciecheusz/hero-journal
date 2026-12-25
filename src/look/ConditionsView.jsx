import Icon from '../shared/icons';
import { CONDITIONS } from '../constants/gameConstants';
import { HELPLESS } from './fight';
import { Sheet } from './Panels';

/* Stany z krótkim opisem skutków, żeby nie szukać ich w podręczniku */
export default function ConditionsView({ T, X, char, setChar, conc, onBreak, onClose }) {
  const E = X.effects, active = char.conditions || {};
  const toggle = key => {
    if (!active[key] && conc && HELPLESS.includes(key)) onBreak();
    setChar(c => { const conditions = { ...(c.conditions || {}) }; if (conditions[key]) delete conditions[key]; else conditions[key] = true; return { ...c, conditions }; });
  };
  return (
    <Sheet title={E.title} onClose={onClose} X={X} className="full">
      <p className="lk-note">{E.note}</p>
      <div className="lk-conds">{CONDITIONS.map(({ key }) => (
        <button key={key} aria-pressed={!!active[key]} className={active[key] ? 'on' : ''} onClick={() => toggle(key)}>
          <Icon name={`cond-${key}`} size={26} color="currentColor"/><span><b>{T.CONDITIONS[key]}</b><small>{E[key]}{conc && HELPLESS.includes(key) && ` ${E.breaks}`}</small></span></button>))}</div>
    </Sheet>
  );
}
