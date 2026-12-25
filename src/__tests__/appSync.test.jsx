/* Start aplikacji bez internetu, z podstawionym Firebase */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRoot } from 'react-dom/client';

const fake = vi.hoisted(() => ({ read: vi.fn(), write: vi.fn(), signIn: null }));
vi.mock('../firebase/index', () => ({ auth: {}, googleProvider: {}, firebaseReady: true, db: {} }));
vi.mock('firebase/auth', () => ({
  signInWithPopup: vi.fn(), signOut: vi.fn(),
  onAuthStateChanged: (auth, cb) => { fake.signIn = cb; return () => {}; },
}));
vi.mock('firebase/firestore', () => ({
  doc: () => ({}), collection: () => ({}), setDoc: fake.write, getDocsFromServer: fake.read, serverTimestamp: () => 0,
}));
vi.mock('../app/HeroJournal', () => ({ default: () => <p>APLIKACJA</p> }));

const { default: App } = await import('../App');
const wait = ms => new Promise(done => setTimeout(done, ms));
let online = true;
Object.defineProperty(navigator, 'onLine', { get: () => online, configurable: true });

async function open() {
  const el = document.body.appendChild(document.createElement('div'));
  const root = createRoot(el);
  root.render(<App/>);
  await wait(50);
  fake.signIn({ uid: 'u' });
  await wait(150);
  return { root, text: () => el.textContent };
}

beforeEach(() => {
  localStorage.clear();
  fake.write.mockReset().mockResolvedValue(undefined);
  fake.read.mockReset().mockResolvedValue({ forEach: f => f({ id: 'hj_char_t', data: () => ({ value: 1, rev: 'n' }) }) });
  online = false;
});

describe('Start bez internetu', () => {
  it('otwiera aplikację mimo niewysłanych zmian i nadrabia po powrocie internetu', async () => {
    localStorage.setItem('hj_lang', '"pl"');
    localStorage.setItem('hj_profiles', '[{"id":"t"}]');
    localStorage.setItem('hj_syn_hj_profiles', 'r1');
    localStorage.setItem('hj_dirty_hj_profiles', '1');
    const app = await open();
    expect(app.text()).toContain('APLIKACJA');
    expect(app.text()).toContain('Brak połączenia');
    expect(fake.write).not.toHaveBeenCalled();

    online = true;
    window.dispatchEvent(new Event('online'));
    await wait(100);
    expect(localStorage.getItem('hj_dirty_hj_profiles')).toBeNull();
    expect(localStorage.getItem('hj_char_t')).toBe('1');
    expect(app.text()).toContain('Zsynchronizowano');
    app.root.unmount();
  });

  it('po dłuższej przerwie pobiera zmiany z innego urządzenia, ale nie w trakcie pisania', async () => {
    online = true;
    localStorage.setItem('hj_lang', '"pl"');
    localStorage.setItem('hj_profiles', '[{"id":"t"},{"id":"z"}]');
    localStorage.setItem('hj_syn_hj_profiles', 'r1');
    localStorage.setItem('hj_active_profile', '"t"');
    localStorage.setItem('hj_syn_hj_active_profile', 'r1');
    const app = await open();
    fake.read.mockClear().mockResolvedValue({ forEach: f => { f({ id: 'hj_char_t', data: () => ({ value: 'z PC', rev: 'pc' }) }); f({ id: 'hj_active_profile', data: () => ({ value: 'z', rev: 'pc' }) }); } });
    let shown = 'visible';
    const state = vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => shown), clock = vi.spyOn(Date, 'now');
    const away = async ms => { const t = performance.timeOrigin + performance.now(); shown = 'hidden'; clock.mockReturnValue(t); document.dispatchEvent(new Event('visibilitychange')); shown = 'visible'; clock.mockReturnValue(t + ms); document.dispatchEvent(new Event('visibilitychange')); await wait(100); };
    await away(5000);
    expect(fake.read).not.toHaveBeenCalled();
    const field = document.body.appendChild(document.createElement('input'));
    field.focus();
    await away(90000);
    expect(fake.read).not.toHaveBeenCalled();
    field.remove();
    await away(90000);
    expect(localStorage.getItem('hj_char_t')).toBe('"z PC"');
    expect(localStorage.getItem('hj_active_profile')).toBe('"t"');
    state.mockRestore(); clock.mockRestore(); app.root.unmount();
  });

  it('na nowym urządzeniu czeka na pierwsze pobranie, zamiast otworzyć pustą aplikację', async () => {
    const app = await open();
    expect(app.text()).not.toContain('APLIKACJA');
    online = true;
    await wait(3200);
    expect(app.text()).toContain('APLIKACJA');
    app.root.unmount();
  }, 10000);
});
