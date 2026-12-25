/* Aktualizacja aplikacji dodanej do ekranu początkowego: iPad trzyma ją otwartą całymi dniami,
   więc nowej wersji szukamy przy powrocie, a odświeżamy tylko wtedy, gdy nic nie jest otwarte. */
const HOUR = 36e5, LAST = 'hj_reload_at';
const BUSY = '.lk-edit, .lk-pad, .lk-panel, .hj-modal, .modal-box, [role="dialog"]';

export const isBusy = (doc = document) => !!doc.querySelector(BUSY) || /^(INPUT|TEXTAREA|SELECT)$/.test(doc.activeElement?.tagName || '') || !!doc.activeElement?.isContentEditable;

/** Najwyżej jedno samoczynne odświeżenie na minutę, żeby nigdy nie wpaść w pętlę */
export function mayReload(store, now) {
  try {
    if (now - Number(store.getItem(LAST) || 0) < 6e4) return false;
    store.setItem(LAST, String(now));
    return true;
  } catch { return false; }
}

export function watchForUpdates() {
  const reload = () => { if (mayReload(sessionStorage, Date.now())) location.reload(); };
  /* Plik z poprzedniej wersji zniknął z pamięci podręcznej (np. przy zmianie stylu) */
  window.addEventListener('vite:preloadError', e => { if (navigator.onLine) { e.preventDefault(); reload(); } });

  const sw = navigator.serviceWorker;
  if (!sw) return;
  const had = !!sw.controller;
  let fresh = false, checked = Date.now();
  sw.addEventListener('controllerchange', () => { fresh = had; });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (fresh) { if (!isBusy()) reload(); return; }
    if (Date.now() - checked < HOUR) return;
    checked = Date.now();
    sw.getRegistration().then(r => r?.update()).catch(() => {});
  });
}
