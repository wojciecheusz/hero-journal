import { describe, it, expect } from 'vitest';
import { formatDay } from '../utils/dates';

describe('formatDay', () => {
  it('formatuje dzień w języku aplikacji', () => {
    expect(formatDay('2026-10-21', 'pl')).toBe('21 października 2026');
    expect(formatDay('2026-10-21', 'en')).toBe('21 October 2026');
  });
  it('nie zmienia pustych i nietypowych wartości', () => {
    expect(formatDay('', 'pl')).toBe('');
    expect(formatDay(undefined, 'pl')).toBe('');
    expect(formatDay('jesień 1492', 'pl')).toBe('jesień 1492');
  });
});
