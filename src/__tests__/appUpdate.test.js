import { isBusy, mayReload } from '../utils/appUpdate';

const store = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };

describe('Aktualizacja aplikacji', () => {
  it('odświeża najwyżej raz na minutę', () => {
    const s = store();
    expect(mayReload(s, 1e6)).toBe(true);
    expect(mayReload(s, 1e6 + 59e3)).toBe(false);
    expect(mayReload(s, 1e6 + 61e3)).toBe(true);
  });
  it('bez dostępu do pamięci nie odświeża wcale', () => {
    expect(mayReload({ getItem: () => { throw new Error('x'); } }, 1e6)).toBe(false);
  });
  it('nie przerywa pisania ani otwartego okna', () => {
    const doc = (open, tag) => ({ querySelector: () => open, activeElement: { tagName: tag } });
    expect(isBusy(doc(null, 'BODY'))).toBe(false);
    expect(isBusy(doc({}, 'BODY'))).toBe(true);
    expect(isBusy(doc(null, 'TEXTAREA'))).toBe(true);
  });
});
