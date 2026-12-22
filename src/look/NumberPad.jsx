import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Portal } from '../shared/Overlay';
import Icon from '../shared/icons';
import { clamp, numMod } from '../utils/math';

/* Klawiatura liczb przy dotkniętej wartości: nic nie zasłania systemowa
   klawiatura, a wpisywanie zaczyna od nowa (jak zaznaczenie całości).
   mode: value (ustaw), delta (dodaj / odejmij / ustaw), hp (obrażenia / leczenie) */
export default function NumberPad({ pad, X, onClose }) {
  const { title, sub, anchor, mode = 'value', value = 0, min = 0, max = 9999, signed = false, auto = null, isAuto = false, onSet, onHp, extra } = pad;
  const [text, setText] = useState('');
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  const n = text === '' || text === '-' ? null : parseInt(text);
  const show = v => (signed ? numMod(v) : String(v));

  useLayoutEffect(() => {
    const b = ref.current.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, a = anchor;
    if (!a) return setPos({ left: (W - b.width) / 2, top: (H - b.height) / 2 });
    const left = clamp(a.left + a.width / 2 - b.width / 2, 12, W - b.width - 12);
    const below = a.bottom + 14, above = a.top - b.height - 14;
    if (below + b.height <= H - 12) return setPos({ left, top: below, tip: a.left + a.width / 2 - left, side: 'top' });
    if (above >= 12) return setPos({ left, top: above, tip: a.left + a.width / 2 - left, side: 'bottom' });
    const right = a.right + 14;
    setPos({ left: right + b.width <= W - 12 ? right : Math.max(12, a.left - b.width - 14), top: clamp(a.top + a.height / 2 - b.height / 2, 12, Math.max(12, H - b.height - 12)) });
  }, [anchor]);

  const press = useCallback(k => setText(t => {
    if (k === 'C') return '';
    if (k === '<') return t.slice(0, -1);
    if (k === '-') return t.startsWith('-') ? t.slice(1) : `-${t}`;
    return t.replace('-', '').length >= 6 ? t : `${t === '0' ? '' : t}${k}`;
  }), []);
  const done = fn => { fn(); onClose(); };
  const apply = () => done(() => { if (n != null) onSet(clamp(n, min, max)); });

  useEffect(() => {
    const key = e => {
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('<');
      else if (e.key === '-' && signed) press('-');
      else if (e.key === 'Escape') onClose();
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [press, onClose, signed]);

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', signed ? '-' : 'C', '0', '<'];
  const hp = mode === 'hp' ? value : null;
  const dmg = hp && n != null ? Math.max(0, hp.current - Math.max(0, n - (hp.temp || 0))) : null;
  return (
    <Portal>
      <div className="lk-scrim clear" onClick={onClose}/>
      <div ref={ref} className="lk-pad" role="dialog" aria-modal="true" aria-label={title} style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden' }}>
        {pos?.side && <i className={`lk-tip ${pos.side}`} style={{ left: pos.tip }}/>}
        <header><b>{title}</b><span>{sub ?? X.pad.now(show(value))}</span></header>
        <output className={text ? '' : 'ph'}>{text === '-' ? '−' : text ? (signed && n >= 0 && mode === 'value' ? numMod(n) : text.replace('-', '−')) : hp ? hp.current : show(value)}</output>
        <div className="lk-keys">
          {keys.map(k => <button key={k} onClick={() => press(k)} aria-label={k === '<' ? '⌫' : k}>{k === '<' ? <svg viewBox="0 0 24 18" width="24" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 1.5h13.5v15H8L1.5 9Z"/><path d="m11.5 6 6 6m0-6-6 6"/></svg> : k === '-' ? '±' : k}</button>)}
        </div>
        {mode === 'hp' && <>
          <div className="lk-two">
            <button className="bad" disabled={!n} onClick={() => done(() => onHp('damage', n))}><b>{X.pad.damage}</b><small>{dmg != null ? `${hp.current} → ${dmg}` : ' '}</small></button>
            <button className="good" disabled={!n} onClick={() => done(() => onHp('heal', n))}><b>{X.pad.heal}</b><small>{n != null ? `${hp.current} → ${Math.min(hp.max, hp.current + n)}` : ' '}</small></button>
          </div>
          <div className="lk-two flat">
            <button disabled={n == null} onClick={() => done(() => onHp('temp', n))}>{X.pad.temp}</button>
            <button disabled={!n} onClick={() => done(() => onHp('max', n))}>{X.pad.max}</button>
          </div>
        </>}
        {mode === 'delta' && <>
          <div className="lk-two">
            <button className="main" disabled={!n} onClick={() => done(() => onSet(clamp(value + n, min, max)))}><b>{X.pad.add}</b><small>{n ? value + n : ' '}</small></button>
            <button disabled={!n} onClick={() => done(() => onSet(clamp(value - n, min, max)))}><b>{X.pad.sub}</b><small>{n ? Math.max(min, value - n) : ' '}</small></button>
          </div>
          <button className="wide" disabled={n == null} onClick={apply}>{X.pad.setTo} {n ?? '…'}</button>
        </>}
        {mode === 'value' && <div className={auto != null ? 'lk-two flat' : ''}>
          {auto != null && <button disabled={isAuto} onClick={() => done(() => onSet(null))}>{X.pad.auto(show(auto))}</button>}
          <button className="wide main" disabled={n == null} onClick={apply}>{X.pad.set}</button>
        </div>}
        {extra && <button className="wide" onClick={() => done(extra.run)}><Icon name={extra.icon || 'sparkles'} color="currentColor"/> {extra.label}</button>}
      </div>
    </Portal>
  );
}
