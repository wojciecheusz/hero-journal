import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { load, save } from '../utils/storage';

/* Wygląd aplikacji: styl grafiki, motyw i animacje rycin.
   „klasyczny" = poprzedni interfejs, zostawiony w całości jako rezerwa. */
export const STYLES = ['mroczne', 'manuskrypt', 'gwiazdy'];
export const CLASSIC = 'klasyczny';
export const MODES = ['light', 'dark', 'auto'];
export const ANIMS = ['full', 'calm', 'off'];
export const ARTS = ['ryciny', 'pixel'];
export const DEFAULT_LOOK = { style: 'mroczne', mode: 'dark', anim: 'full', art: 'ryciny' };

export function normalizeLook(raw) {
  const v = raw && typeof raw === 'object' ? raw : {};
  const pick = (val, list, fb) => (list.includes(val) ? val : fb);
  return {
    style: pick(v.style, [...STYLES, CLASSIC], DEFAULT_LOOK.style),
    last: pick(v.last, STYLES, DEFAULT_LOOK.style),
    mode: pick(v.mode, MODES, DEFAULT_LOOK.mode),
    anim: pick(v.anim, ANIMS, DEFAULT_LOOK.anim),
    art: pick(v.art, ARTS, DEFAULT_LOOK.art),
  };
}

/* Nowy interfejs jest projektowany na tablet; na telefonie działa poprzedni. */
const WIDE = '(min-width: 744px)';
const tabletScreen = () => Math.min(window.screen?.width || 9999, window.screen?.height || 9999) >= 600;

function useMedia(query) {
  const [on, setOn] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const fn = () => setOn(m.matches);
    fn();
    m.addEventListener('change', fn);
    return () => m.removeEventListener('change', fn);
  }, [query]);
  return on;
}

export function useLook() {
  const [look, setLookRaw] = useState(() => normalizeLook(load('hj_look', null)));
  const wide = useMedia(WIDE) && tabletScreen();
  const systemDark = useMedia('(prefers-color-scheme: dark)');
  const active = wide && look.style !== CLASSIC;
  const mode = look.mode === 'auto' ? (systemDark ? 'dark' : 'light') : look.mode;

  const setLook = useCallback(patch => setLookRaw(l => {
    const next = normalizeLook({ ...l, ...patch });
    if (STYLES.includes(next.style)) next.last = next.style;
    save('hj_look', next);
    return next;
  }), []);

  /* Atrybuty na <html>, żeby okna renderowane w <body> miały te same kolory */
  useLayoutEffect(() => {
    const r = document.documentElement;
    if (!active) return;
    r.dataset.look = look.style;
    r.dataset.mode = mode;
    r.dataset.anim = look.anim;
    r.dataset.art = look.art;
    return () => { delete r.dataset.look; delete r.dataset.mode; delete r.dataset.anim; delete r.dataset.art; };
  }, [active, look.style, look.anim, look.art, mode]);

  return { look, setLook, active, wide, mode };
}
