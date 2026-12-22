import { describe, it, expect } from 'vitest';
import { buildLinkMatcher, splitByLinks, linkableEntities, sessionsMentioning } from '../utils/entityLinks';

const npc = name => ({ name, tab: 'npcs', type: 'npc' });
const links = (text, entities) => splitByLinks(text, buildLinkMatcher(entities))
  .filter(p => typeof p !== 'string').map(p => [p.text, p.entity.name]);

const THORNE = 'Valerius Thorne ("Złoty Język")';
const CAST = [npc(THORNE), npc('Alistair'), npc('Elara Vein'), npc('Biały Elf'), npc('Królowa Kruków'),
  npc('Aelis Varro'), npc('Aelis Varo'), npc('Jon'), { name: 'Turndorf', tab: 'locations', type: 'location' }];

describe('linki w notatkach', () => {
  it('pełna nazwa bez względu na wielkość liter', () => {
    expect(links('Spotkaliśmy alistair i Alistair.', CAST).map(l => l[0])).toEqual(['alistair', 'Alistair']);
  });
  it('nazwa bez nawiasu, przydomek i samo imię', () => {
    expect(links('Valerius Thorne uciekł', CAST)).toEqual([['Valerius Thorne', THORNE]]);
    expect(links('Złoty Język kłamał', CAST)).toEqual([['Złoty Język', THORNE]]);
    expect(links('Potem Valerius wrócił', CAST)).toEqual([['Valerius', THORNE]]);
  });
  it('polska odmiana', () => {
    expect(links("willa Valerius'a Thorne'a, list do Złotego Języka", CAST).map(l => l[0])).toEqual(["Valerius'a Thorne'a", 'Złotego Języka']);
    expect(links('Znaleźliśmy Alistaira, rozmowa z Elarą, dla Elary, w Turndorfie, Królową Kruków', CAST).map(l => l[0]))
      .toEqual(['Alistaira', 'Elarą', 'Elary', 'Turndorfie', 'Królową Kruków']);
  });
  it('nie linkuje w środku słów, małą literą odmienionych i niejednoznacznych', () => {
    expect(links('pasjonat, regionie, jony, Echo Białego Dębu, Królowa, Aelis', CAST)).toEqual([]);
  });
  it('przy tej samej nazwie wygrywa późniejszy wpis', () => {
    expect(splitByLinks('Arka', buildLinkMatcher([npc('Arka'), { name: 'arka', tab: 'inventory', type: 'inventory' }]))[0].entity.tab).toBe('inventory');
  });
  it('zachowuje cały tekst i znosi puste dane', () => {
    const text = 'Od Alistaira do Valeriusa (i z powrotem).';
    expect(splitByLinks(text, buildLinkMatcher(CAST)).map(p => p.text ?? p).join('')).toBe(text);
    expect(splitByLinks('tekst', buildLinkMatcher([]))).toEqual(['tekst']);
    expect(splitByLinks('', null)).toEqual([]);
  });
});

describe('sesje, w których pada wpis', () => {
  const matcher = buildLinkMatcher(linkableEntities({
    factions: [{ name: 'Gildia "Cieniste Dłonie"' }, { name: 'Wspólna' }], npcs: [{ name: THORNE }, { name: 'Wspólna' }],
    locations: [{ name: 'Turndorf' }], quests: [], inventory: [], skills: [],
  }));
  const sessions = [
    { id: 1, title: 'Droga do Turndorfu', notes: 'Valerius nas zdradził Cienistym Dłoniom.' },
    { id: 2, title: '#2' },
    { id: 3, title: '#3', notes: 'Wspólna i Valerius Thorne' },
  ];
  const ids = (tab, name) => sessionsMentioning(sessions, matcher, { tab, name }).map(s => s.id);

  it('szuka w tytule i notatkach, także odmienionych i skróconych nazw', () => {
    expect(ids('npcs', THORNE)).toEqual([1, 3]);
    expect(ids('locations', 'Turndorf')).toEqual([1]);
    expect(ids('factions', 'Gildia "Cieniste Dłonie"')).toEqual([1]);
  });
  it('przy tej samej nazwie postać ma pierwszeństwo przed frakcją', () => {
    expect(ids('npcs', 'Wspólna')).toEqual([3]);
    expect(ids('factions', 'Wspólna')).toEqual([]);
  });
  it('bez wpisów niczego nie znajduje', () => {
    expect(sessionsMentioning(sessions, null, { tab: 'npcs', name: 'Jon' })).toEqual([]);
  });
});
