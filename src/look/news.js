/* Co nowego: kropka przy pomocy, dopóki lista nie zostanie otwarta (tylko na tym urządzeniu) */
export const NEWS = '2026-12-25b';
const KEY = 'hjnews';
export function newsSeen() { try { return localStorage.getItem(KEY) === NEWS; } catch { return true; } }
export function markNews() { try { localStorage.setItem(KEY, NEWS); } catch { /* tryb prywatny */ } }
