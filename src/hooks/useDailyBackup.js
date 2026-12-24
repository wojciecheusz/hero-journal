import { useEffect, useRef } from 'react';
import { saveBackup } from '../utils/backups';

/* Kopia otwartego bohatera raz dziennie: po starcie i po powrocie do aplikacji,
   bo na iPadzie potrafi ona stać otwarta przez wiele dni. */
export function useDailyBackup(profiles, activeId) {
  const profile = useRef(null);
  useEffect(() => { profile.current = profiles.find(p => p.id === activeId) || null; });
  useEffect(() => {
    if (!activeId) return;
    const run = () => { if (document.visibilityState === 'visible') saveBackup(profile.current); };
    const t = setTimeout(run, 2500);
    document.addEventListener('visibilitychange', run);
    return () => { clearTimeout(t); document.removeEventListener('visibilitychange', run); };
  }, [activeId]);
}
