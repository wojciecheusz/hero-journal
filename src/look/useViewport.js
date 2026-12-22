import { useEffect, useState } from 'react';

/* ── Widoczny obszar nad klawiaturą iPada ─────────────────────── */
export function useViewport() {
  const read = () => { const v = window.visualViewport; return v ? { top: v.offsetTop, height: v.height } : { top: 0, height: window.innerHeight }; };
  const [box, setBox] = useState(read);
  useEffect(() => {
    const v = window.visualViewport;
    if (!v) return;
    const fn = () => setBox(read());
    v.addEventListener('resize', fn); v.addEventListener('scroll', fn);
    return () => { v.removeEventListener('resize', fn); v.removeEventListener('scroll', fn); };
  }, []);
  return box;
}
