import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { TRANSLATIONS } from '../i18n/translations';
import { TEXTS } from '../look/texts';
import { ENGRAVINGS, artFor, artUrl, keepArt, library, pixelUrls, sheetPos, SHEETS } from '../look/art';
import { GENERICS } from '../look/zestaw';
import { guessId } from '../look/guess';
import SHEET from '../look/pixel/zestaw.json';
import { LOC_TYPES_ENUM, ITEM_TYPES_ENUM, FACTION_TYPES_ENUM, SPELL_SCHOOLS_ENUM } from '../constants/enums';
import { withPending, packDraft, openDraft } from '../look/schema';
import { normalizeLook, DEFAULT_LOOK } from '../look/useLook';
import { noteTarget, appendNote, withoutNote, searchAll, snippetOf } from '../look/handyLib';
import { putTrash, readTrash, takeTrash, restoreInto } from '../look/trash';
import { staleKeys, renamedCopy } from '../utils/backups';
import { concentrationDc, endFight, isConcentration, nextTurn, NO_FIGHT, toggleUsed, rollEffect, mixMode } from '../look/fight';
import { chronicleHtml, chronicleText, entryText } from '../look/share';
import { mapLayout, worldGraph } from '../look/worldmap';
import { castOf, lastSessions, openQuests, questionsIn, spent, toLearn } from '../look/recap';
import { stem, unknownNames } from '../look/names';
import { buildLinkMatcher, linkableEntities } from '../utils/entityLinks';
import { parseDice, formatDice, diceIn, rollDice, rollCheck, crit, addDie, random, rollables } from '../look/dice';
import { chronicleOf, monthsOf, windowStart, sectionsOf, searchIn, applyFilters, combatLists, usesLeft, statBelow, withProf, withOverride, profState, nextProf } from '../look/model';

const T = TRANSLATIONS.pl, X = TEXTS.pl;

describe('ustawienia wyglądu', () => {
  it('uszkodzony zapis wraca do ustawień domyślnych', () => {
    expect(normalizeLook(null)).toMatchObject(DEFAULT_LOOK);
    expect(normalizeLook({ style: 'x', mode: 'light', anim: 7 })).toMatchObject({ style: 'mroczne', mode: 'light', anim: 'full' });
  });
  it('poprzedni wygląd pamięta ostatni nowy styl', () => {
    expect(normalizeLook({ style: 'klasyczny', last: 'gwiazdy' })).toMatchObject({ style: 'klasyczny', last: 'gwiazdy' });
  });
  it('polska i angielska wersja mają te same teksty', () => {
    const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
    const main = t => keys(t).filter(k => !k.startsWith('skillName.')).sort();   // skróty nazw są tylko po polsku
    expect(main(TEXTS.en)).toEqual(main(TEXTS.pl));
  });
});

describe('biblioteka rycin', () => {
  it('każda rycina ma plik i niepowtarzalne id', () => {
    expect(new Set(ENGRAVINGS.map(e => e.id)).size).toBe(ENGRAVINGS.length);
    ENGRAVINGS.forEach(e => { expect(artUrl(e)).toBeTruthy(); expect(existsSync(`src/look/art/${e.file}.webp`)).toBe(true); });
  });
  it('wybór gracza ma pierwszeństwo przed ryciną wpisu', () => {
    expect(artFor('npcs', { name: ' malakor ' }).id).toBe('malakor');
    expect(artFor('npcs', { name: 'Malakor', image: 'kot' }).id).toBe('kot');
    expect(artFor('npcs', { name: 'Malakor', image: 'none' })).toBeNull();
    expect(artFor('npcs', { name: 'Malakor', image: 'usunieta' }).id).toBe('malakor');
    expect(artFor('npcs', { name: 'Ktoś' })).toBeNull();
    expect(artFor('locations', { name: 'Karczma "Pod Lipą"' }).id).toBe('karczma');
    expect(artFor('locations', { name: '' })).toBeNull();
  });
});

describe('pixel art', () => {
  const ids = new Set(library(true).map(e => e.id)), id = (kind, e) => artFor(kind, e, true)?.id;
  it('zestaw i arkusz mają te same motywy, a kampania własne pliki', () => {
    expect(GENERICS.map(e => e.id).sort()).toEqual([...SHEET.ids].sort());
    expect(ids.size).toBe(library(true).length);
    expect(SHEETS.every(Boolean)).toBe(true);
    ENGRAVINGS.forEach(e => expect(pixelUrls(e.id).every(Boolean)).toBe(true));
    expect(sheetPos(SHEET.ids[0])['--bs']).toBe(`${SHEET.cols * 66 / .64}% ${SHEET.rows * 82 / .8}%`);
  });
  it('każdy rodzaj wpisu ma grafikę', () => {
    LOC_TYPES_ENUM.forEach(type => expect(ids.has(id('locations', { name: 'X', type }))).toBe(true));
    ITEM_TYPES_ENUM.forEach(type => expect(ids.has(id('inventory', { name: 'X', type }))).toBe(true));
    FACTION_TYPES_ENUM.forEach(type => expect(ids.has(id('factions', { name: 'X', type }))).toBe(true));
    SPELL_SCHOOLS_ENUM.forEach(school => expect(ids.has(id('spells', { name: 'X', school }))).toBe(true));
    ['npcs', 'skills', 'quests', 'sessions'].forEach(k => expect(ids.has(id(k, { name: 'X' }))).toBe(true));
    expect(artFor('char', { name: 'X' }, true)).toBeNull();
  });
  it('dobiera grafikę po nazwie i roli, a dopiero potem po rodzaju', () => {
    const g = (kind, name, rest) => guessId(kind, { name, title: name, ...rest });
    expect(['Jaskinia Trolli', 'Las Szeptów', 'Leśna Wioska', 'Góry Mgieł', 'Port Zachodni', 'Świątynia Światła', 'Zamek Hrabiego', 'Portret'].map(n => g('locations', n, { type: 'other' })))
      .toEqual(['jaskinia', 'las', 'wioska', 'gory', 'port', 'swiatynia', 'zamek', 'podroz']);
    expect(['Łuk długi', 'Mikstura leczenia', 'Pierścień ochrony', 'Klucz do bramy', 'Lina'].map(n => g('inventory', n, { type: 'general' }))).toEqual(['luk', 'mikstura', 'pierscien', 'klucz', 'plecak']);
    expect(['królowa', 'Karczmarz', 'kapłanka', 'liczmistrz', ''].map(role => g('npcs', 'Ana', { role }))).toEqual(['krolowa', 'karczmarz', 'kaplanka', 'nieznajomy', 'nieznajomy']);
  });
  it('grafika uniwersalna nie zmienia trybu rycin, a „bez grafiki” działa w obu', () => {
    expect(artFor('npcs', { name: 'Ktoś', image: 'smok' })).toBeNull();
    expect(artFor('npcs', { name: 'Malakor', image: 'smok' }).id).toBe('malakor');
    expect(id('npcs', { name: 'Malakor', image: 'smok' })).toBe('smok');
    expect(id('factions', { name: 'X', type: 'cult', image: 'none' })).toBeUndefined();
  });
});

describe('kronika przy 50 sesjach', () => {
  const sessions = Array.from({ length: 50 }, (_, i) => ({ id: i, number: 50 - i, title: `S${50 - i}`, date: `2026-${String(12 - Math.floor(i / 5)).padStart(2, '0')}-10` }));
  it('idzie od najstarszej i grupuje miesiące od najnowszego', () => {
    const c = chronicleOf(sessions);
    expect([c[0].n, c[49].n]).toEqual([1, 50]);
    const m = monthsOf(c, 'pl', X);
    expect(m).toHaveLength(10);
    expect(m[0].title).toMatch(/^Grudzień/);
    expect(m.flatMap(x => x.items)).toHaveLength(50);
  });
  it('niespójna numeracja liczy się od nowa', () => {
    expect(chronicleOf([{ id: 1, number: 2 }, { id: 2, number: 2 }]).map(c => c.n)).toEqual([1, 2]);
  });
  it('okno siedmiu wpisów nie wychodzi poza listę', () => {
    expect([windowStart(0, 50), windowStart(25, 50), windowStart(49, 50), windowStart(2, 3)]).toEqual([0, 22, 43, 0]);
  });
});

describe('listy, walka i biegłości', () => {
  const npcs = [{ id: 1, name: 'Anna', relation: 'ally' }, { id: 2, name: 'Zły', relation: 'hostile', pinned: true }, { id: 3, name: 'Kto', relation: 'nieznana-wartość' }];
  it('żaden wpis nie znika z sekcji', () => {
    const ids = sectionsOf('npcs', npcs, T, X).flatMap(s => s.items.map(e => e.id));
    expect(ids.sort()).toEqual([1, 2, 3]);
  });
  it('szukanie i puste filtry', () => {
    expect(searchIn('npcs', npcs, 'ann').map(e => e.id)).toEqual([1]);
    expect(applyFilters(npcs, [])).toHaveLength(3);
  });
  it('w walce widać tylko wyposażone i przygotowane', () => {
    const c = combatLists({ inventory: [{ id: 1, type: 'weapon', equipped: true }, { id: 2, type: 'weapon' }, { id: 3, type: 'armor', equipped: true }], spells: [{ id: 4, inUse: true }, { id: 5 }], skills: [{ id: 6, inUse: true }] });
    expect([c.attacks, c.abilities, c.ready].map(l => l.map(x => x.entry.id))).toEqual([[1, 4], [6], [3]]);
  });
  it('czar bez własnych użyć liczy komórki', () => {
    expect(usesLeft('spells', { level: 'level1' }, { spellSlots: { level1: { max: 2, used: 1 } } })).toBe(1);
    expect(usesLeft('spells', { level: 'cantrip' }, {})).toBeNull();
  });
  it('biegłość przechodzi cykl i kasuje ręczną wartość', () => {
    let c = withOverride({}, 'skill', 'stealth', 9);
    for (const want of ['prof', 'exp', 'none']) { c = withProf(c, 'skill', 'stealth', nextProf[profState(c, 'skill', 'stealth')]); expect(profState(c, 'skill', 'stealth')).toBe(want); }
    expect(c.skillOverride.stealth).toBeUndefined();
  });
});

describe('zapis wpisu i szkice', () => {
  it('niedodany tag i cel trafiają do zapisu bez dubli', () => {
    const v = { tags: ['port'], kroks: [] };
    const out = withPending(v, { tags: ' Smok ', kroks: ' Znaleźć mapę ', goalId: 'g1' });
    expect(out.tags).toEqual(['port', 'smok']);
    expect(out.kroks).toEqual([{ id: 'g1', text: 'Znaleźć mapę', done: false }]);
    expect(withPending(v, { tags: 'PORT' }).tags).toEqual(['port']);
    expect(withPending(v, {})).toEqual(v);
  });

  it('szkic nie nadpisuje pól zmienionych później', () => {
    const base = { name: 'A', desc: 'stare' };
    const raw = packDraft(base, { name: 'B', desc: 'szkic' });
    expect(openDraft(raw, base)).toEqual({ apply: { name: 'B', desc: 'szkic' }, conflict: null });
    expect(openDraft(raw, { name: 'A', desc: 'nowsze' })).toEqual({ apply: { name: 'B' }, conflict: { desc: 'szkic' } });
    expect(openDraft(raw, { name: 'A', desc: 'szkic' })).toEqual({ apply: { name: 'B' }, conflict: null });
    expect(openDraft(null, base)).toEqual({ apply: null, conflict: null });
  });

  it('szkic z poprzedniej wersji nadal się otwiera', () => {
    expect(openDraft({ name: 'B' }, { name: 'A' })).toEqual({ apply: { name: 'B' }, conflict: null });
  });

  it('własna rycina zostaje po zmianie nazwy', () => {
    const before = { name: 'Malakor' };
    expect(keepArt('npcs', before, { name: 'Malakor Zdrajca' }).image).toBe(artFor('npcs', before).id);
    expect(keepArt('npcs', before, { name: 'Malakor', role: 'x' })).toEqual({ name: 'Malakor', role: 'x' });
    expect(keepArt('npcs', { name: 'Ktoś' }, { name: 'Inny' }).image).toBeUndefined();
  });

  it('długa nazwa przenosi liczby pod spód', () => {
    expect(statBelow({ name: 'Rapier', right: '+7 / 1d8+4' })).toBe(false);
    expect(statBelow({ name: 'Runiczny miecz dwuręczny', right: '+12 / 2d6+4' })).toBe(true);
    expect(statBelow({ name: 'Bardzo długa nazwa zbroi paradnej', right: 'AC 13' })).toBe(false);
  });
});

describe('Podręczne: szybka notatka', () => {
  it('dopisuje do wpisu z dziś albo z wczoraj, starszy zostawia w spokoju', () => {
    expect(noteTarget([{ id: 5, date: '2026-12-24' }], '2026-12-24')).toBe(5);
    expect(noteTarget([{ id: 5, date: '2026-12-31' }], '2027-01-01')).toBe(5);
    expect(noteTarget([{ id: 5, date: '2026-12-20' }], '2026-12-24')).toBe(null);
    expect(noteTarget([{ id: 5, date: '2026-12-29' }], '2026-12-24')).toBe(null);
    expect(noteTarget([{ id: 5, date: '' }], '2026-12-24')).toBe(null);
    expect(noteTarget([], '2026-12-24')).toBe(null);
  });
  it('cofnięcie zdejmuje tylko dopisek', () => {
    const n = appendNote('Stary tekst.\n', ' Nowy. ');
    expect(n).toBe('Stary tekst.\n\nNowy.');
    expect(withoutNote(n, 'Nowy.')).toBe('Stary tekst.');
    expect(withoutNote(appendNote(n, 'Trzeci.'), 'Nowy.')).toBe('Stary tekst.\n\nTrzeci.');
    expect(withoutNote('Zmienione', 'Nowy.')).toBe('Zmienione');
    expect(appendNote('', 'Pierwszy')).toBe('Pierwszy');
  });
});

describe('Podręczne: szukanie wszędzie', () => {
  const data = {
    npcs: [{ id: 1, name: 'Brat Olek', notes: 'Zna Łódź.' }, { id: 2, name: 'Łódka', notes: '' }], locations: [{ id: 3, name: 'Port', notes: 'Cumuje tu stara łódź rybacka, którą co noc ktoś przestawia w inne miejsce nabrzeża.', pinned: true }],
    factions: [], quests: [{ id: 4, name: 'Zlecenie', kroks: [{ id: 1, text: 'Znaleźć łódź' }] }], sessions: [], inventory: [], skills: [], spells: [],
  };
  it('zbiera trafienia z działów i stawia nazwy przed treścią', () => {
    const r = searchAll(data, 'lod');
    expect(r.map(g => [g.kind, g.items.map(i => i.entry.id)])).toEqual([['npcs', [2, 1]], ['locations', [3]], ['quests', [4]]]);
    expect(r[0].items[0].snippet).toBe('');
    expect(r[0].items[1].snippet).toBe('Zna Łódź.');
    expect(r[2].items[0].snippet).toBe('Znaleźć łódź');
  });
  it('bez zapytania pokazuje przypięte, fragment skraca się wokół trafienia', () => {
    expect(searchAll(data, ' ').map(g => g.kind)).toEqual(['locations']);
    expect(snippetOf('locations', data.locations[0], 'nabrzeza')).toMatch(/^….*nabrzeża\.$/);
  });
});

describe('Kości', () => {
  const seq = (...n) => () => n.shift();
  it('czyta zapis po polsku i po angielsku', () => {
    expect(formatDice(parseDice('2d6+1D8 + 4'))).toBe('2k6+1k8+4');
    expect(formatDice(parseDice('k20−1'))).toBe('1k20−1');
    expect(formatDice(parseDice('1k4'), 'en')).toBe('1d4');
    ['', '4', 'abc', '2k', '2k6+', '0k6', '99k6', '2k1', '1k8 cięte'].forEach(x => expect(parseDice(x)).toBe(null));
  });
  it('liczy sumę z premią i odejmowaną kością', () => {
    expect(rollDice(parseDice('2k6+1k8+4'), seq(3, 5, 7)).total).toBe(19);
    expect(rollDice(parseDice('1k8-1k4'), seq(6, 4)).total).toBe(2);
    expect(formatDice(crit(parseDice('1k8+4')))).toBe('2k8+4');
  });
  it('ułatwienie bierze wyższą, utrudnienie niższą kość', () => {
    expect(rollCheck(5, 1, seq(4, 20))).toMatchObject({ total: 25, kept: 20, nat: 20 });
    expect(rollCheck(5, -1, seq(4, 20))).toMatchObject({ total: 9, kept: 4, nat: 0 });
    expect(rollCheck(-2, 0, seq(1))).toMatchObject({ total: -1, nat: 1, rolls: [1] });
  });
  it('wyciąga rzuty z opisu, pomija k20 i powtórki', () => {
    expect(diceIn('4D6 Raz na turę, potem 4k6. Rzut 1k20 na 10-15.').map(d => formatDice(d))).toEqual(['4k6']);
    expect(diceIn('Leczy 2k4 + 2 albo 1k4').map(d => formatDice(d))).toEqual(['2k4+2', '1k4']);
  });
  it('broń ma premię i obrażenia, wpisy bez rzutów znikają', () => {
    const lists = { attacks: [{ kind: 'inventory', entry: { id: 1, type: 'weapon', modifier: '7', damage: '1d8+4', effect: 'rana 1k4' } }, { kind: 'spells', entry: { id: 2, description: '2k8' } }], abilities: [{ kind: 'skills', entry: { id: 3, description: 'bez kości' } }], ready: [] };
    expect(rollables(lists, 6).map(r => [r.hit, r.dice.map(d => formatDice(d))])).toEqual([[7, ['1k8+4', '1k4']], [6, ['2k8']]]);
  });
  it('składa kości w ręce, a los mieści się w zakresie', () => {
    expect(formatDice([6, 4, 6].reduce(addDie, { dice: [], mod: 1 }))).toBe('1k4+2k6+1');
    const r = Array.from({ length: 600 }, () => random(6));
    expect(new Set(r).size).toBe(6); expect(Math.min(...r)).toBe(1); expect(Math.max(...r)).toBe(6);
  });
});

describe('Ostatnio usunięte i kopie', () => {
  it('kosz trzyma wpis raz, oddaje go i znosi uszkodzony zapis', () => {
    localStorage.setItem('hjtrash:p', 'x'); expect(readTrash('p')).toEqual([]);
    putTrash('p', 'npcs', { id: 1, name: 'A' }, 1); putTrash('p', 'locations', { id: 1, name: 'B' }, 2); putTrash('p', 'npcs', { id: 1, name: 'A2' }, 3);
    expect(readTrash('p').map(t => t.entry.name)).toEqual(['A2', 'B']);
    expect(takeTrash('p', 'npcs', 1).map(t => t.entry.name)).toEqual(['B']);
    expect(readTrash('inny')).toEqual([]);
  });
  it('przywrócona sesja wraca na swoje miejsce, a obecny wpis się nie podwaja', () => {
    const l = [{ id: 5, number: 5 }, { id: 3, number: 3 }];
    expect(restoreInto('sessions', l, { id: 4, number: 4 }).map(s => s.id)).toEqual([5, 4, 3]);
    expect(restoreInto('sessions', l, { id: 1, number: 1 }).map(s => s.id)).toEqual([5, 3, 1]);
    expect(restoreInto('npcs', l, { id: 5 })).toBe(l);
  });
  it('zostaje 14 kopii dziennych na bohatera, kopie przed usunięciem liczone osobno', () => {
    const day = Array.from({ length: 16 }, (_, i) => ({ key: `a${i}`, pid: 'a', why: 'day', at: i }));
    expect(staleKeys([...day, { key: 'b', pid: 'b', why: 'day', at: 0 }, { key: 'r', pid: 'a', why: 'reset', at: 0 }]).sort()).toEqual(['a0', 'a1']);
  });
  it('wczytana kopia ma dopisek w imieniu', () => {
    const d = JSON.parse(renamedCopy(JSON.stringify({ hj_export_version: 1, profile: { id: 'x', name: 'Khoro' }, slots: { char: { name: ' Khoro ', ac: 3 } } }), 'kopia'));
    expect(d.profile.name).toBe('Khoro (kopia)'); expect(d.slots.char).toEqual({ name: 'Khoro (kopia)', ac: 3 });
  });
});

describe('Nazwy bez wpisu', () => {
  const data = {
    char: { name: 'Borek' }, inventory: [], skills: [], spells: [], quests: [], locations: [],
    npcs: [{ id: 1, name: 'Jorun', notes: 'Mistrz Alyssy. Zna też Borka.' }], factions: [{ id: 2, name: 'Szare Dłonie', notes: '' }],
    sessions: [{ id: 3, title: '', notes: 'Drzwi otworzyła Alyssa. Potem spotkaliśmy Joruna i elitę Szarych Dłoni koło Srebrnej Studni. Wtedy padało, a z nami był Tomek.' }],
  };
  const run = skip => unknownNames(data, buildLinkMatcher(linkableEntities(data)), skip);
  it('łączy odmiany, pomija bohatera, istniejące wpisy, początki zdań i pojedyncze słowa', () => {
    expect(run().map(g => [g.name, g.places.map(p => p.kind)])).toEqual([['Alyssa', ['sessions', 'npcs']], ['Srebrnej Studni', ['sessions']]]);
    expect(run()[0].places[0].text).toContain('otworzyła Alyssa');
  });
  it('pominięta nazwa nie wraca', () => { expect(run([stem('Alyssa')]).map(g => g.name)).toEqual(['Srebrnej Studni']); });
});

describe('Ostatnio', () => {
  const data = {
    npcs: [{ id: 1, name: 'Jorun' }], factions: [{ id: 2, name: 'Szare Dłonie' }], locations: [], quests: [{ id: 5, name: 'Klucz', status: 'active', kroks: [{ id: 1, text: 'A', done: true }, { id: 2, text: 'B' }] }, { id: 6, name: 'Stare', status: 'completed' }],
    sessions: [{ id: 9, title: 'Sen', notes: '' }, { id: 8, title: '', notes: 'Jorun zdradził. Szare Dłonie uciekły, a Jorun za nimi.' }, { id: 7, notes: 'x' }, { id: 6, notes: 'Dawne' }],
    inventory: [{ id: 1, name: 'Różdżka', uses: { max: 3, used: 1 } }, { id: 2, name: 'Lina', qty: 1 }], skills: [{ id: 3, name: 'Szał', uses: { max: 2, used: 0 } }], spells: [],
  };
  const m = buildLinkMatcher(linkableEntities(data));
  it('otwiera najnowszy wpis z notatkami', () => { const r = lastSessions(data.sessions); expect([r.open, r.list.length]).toEqual([8, 3]); expect(lastSessions([])).toEqual({ list: [], open: null }); });
  it('zbiera postacie i frakcje bez powtórek', () => { expect(castOf(data.sessions, data, m).map(c => c.entry.name)).toEqual(['Jorun', 'Szare Dłonie']); });
  it('pokazuje najbliższy cel', () => { expect(openQuests(data.quests).map(q => [q.entry.name, q.next, q.progress])).toEqual([['Klucz', 'B', [1, 2]]]); });
  it('wyławia pytania, ale nie dialogi', () => {
    expect(questionsIn('Znaleźliśmy klucz. Kto go zgubił? Kapłan spytał: „Czy to wasz klucz?” Szef to Rurik (?)')).toEqual(['Kto go zgubił?', 'Szef to Rurik?']);
    expect([questionsIn('?'), questionsIn(null), questionsIn('Nic.')]).toEqual([[], [], []]);
  });
  it('zbiera niewiadome, najpierw z ostatnich sesji', () => {
    const d = { npcs: [{ id: 1, name: 'Aron', role: '?', connections: '?' }, { id: 2, name: 'Bela', role: 'kowal' }, { id: 3, name: 'Celia', affiliation: 'Straż?' }], quests: [{ id: 4, name: 'Stare', status: 'completed', description: 'Kto to zrobił?' }] };
    expect(toLearn(d, T, X, [d.npcs[2]]).map(l => [l.entry.name, l.fields])).toEqual([['Celia', [T.NPCS.affiliation]], ['Aron', [T.NPCS.role, X.connections]]]);
  });
  it('wymienia tylko to, co zużyte', () => {
    const r = spent(data, { spellSlots: { level1: { max: 4, used: 1 }, level2: { max: 2, used: 0 } } });
    expect([r.items.map(i => [i.name, i.left, i.max]), r.slots]).toEqual([[['Różdżka', 2, 3]], [{ lv: 'level1', left: 3, max: 4 }]]);
  });
});

describe('Pomocnik walki', () => {
  it('nowa tura odnawia akcje, koniec zostawia koncentrację', () => {
    let f = toggleUsed(nextTurn({ ...NO_FIGHT, conc: 'Lot' }), 'reaction');
    expect([f.round, f.used]).toEqual([1, { reaction: true }]);
    f = nextTurn(f); expect([f.round, f.used]).toEqual([2, {}]);
    expect(endFight(f)).toEqual({ round: 0, used: {}, conc: 'Lot', byHand: false });
  });
  it('ST koncentracji to połowa obrażeń, najmniej 10', () => { expect([1, 21, 22, 45].map(concentrationDc)).toEqual([10, 10, 11, 22]); });
  it('rozpoznaje czar z koncentracją', () => { expect([{ duration: 'Koncentracja do 1 godziny' }, { duration: 'Concentration, 1 min' }, { duration: 'Natychmiastowy' }, {}].map(isConcentration)).toEqual([true, true, false, false]); });
});

describe('Kronika dla drużyny', () => {
  const X = TEXTS.pl;
  const sessions = [{ id: 2, number: 2, title: '', date: '2026-06-17', notes: '**Uwaga** na <script>alert(1)</script>\n\n- miecz\n- lina' }, { id: 3, number: 1, title: 'Początek', notes: 'Karczma.' }, { id: 4, number: 0, title: 'Pusty', notes: ' ' }];
  it('tekst jest bez znaczników, od najstarszego wpisu', () => {
    expect(entryText(sessions[0], X, 'pl')).toBe('Sesja 2, 17 czerwca 2026\n\nUwaga na <script>alert(1)</script>\n\n• miecz\n• lina');
    const t = chronicleText(sessions, X, 'pl');
    expect(t.indexOf('Początek')).toBeLessThan(t.indexOf('Sesja 2')); expect(t).not.toContain('Pusty');
  });
  it('plik nie wykona niczego z notatek', () => {
    const h = chronicleHtml(sessions, 'A & <b>', X, 'pl');
    expect(h).not.toContain('<script'); expect(h).toContain('&lt;script&gt;'); expect(h).toContain('A &amp; &lt;b&gt;'); expect(h).toContain('<strong>Uwaga</strong>');
  });
});

describe('Mapa powiązań', () => {
  const data = {
    inventory: [], skills: [], spells: [], quests: [], locations: [],
    npcs: [{ id: 1, name: 'Jorun', affiliation: 'Szare Dłonie', connections: 'Mirela' }, { id: 2, name: 'Mirela', notes: 'Boi się Joruna i Bractwa Świtu.' }, { id: 3, name: 'Tasza' }, { id: 4, name: 'Orwen' }],
    factions: [{ id: 1, name: 'Bractwo Świtu', leader: 'Orwen' }, { id: 2, name: 'Szare Dłonie' }],
  };
  const g = worldGraph(data, buildLinkMatcher(linkableEntities(data)));
  it('przypisuje do frakcji po przynależności albo przywództwie', () => {
    expect(g.groups.map(x => [x.hub.entry.name, x.members.map(m => m.entry.name)])).toEqual([['Bractwo Świtu', ['Orwen']], ['Szare Dłonie', ['Jorun']]]);
    expect(g.free.map(m => m.entry.name)).toEqual(['Mirela', 'Tasza']);
  });
  it('wzmianka nie zastępuje mocniejszego powiązania i nic się nie powtarza', () => {
    const e = g.edges.filter(x => [x.a, x.b].sort().join() === 'npcs/1,npcs/2');
    expect(e).toHaveLength(1); expect(e[0].strong).toBe(true);
  });
  it('znaki mieszczą się na szerokości i nie leżą na sobie', () => {
    const many = { groups: [9, 5, 2, 1, 0].map((n, i) => ({ hub: { key: `f${i}` }, members: Array.from({ length: n }, (_, k) => ({ key: `m${i}-${k}` })) })), free: Array.from({ length: 13 }, (_, k) => ({ key: `x${k}` })) };
    [720, 1080].forEach(w => {
      const { pos, height } = mapLayout(many, w), p = Object.values(pos);
      expect(p).toHaveLength(35);
      p.forEach(([x, y]) => { expect(x).toBeGreaterThanOrEqual(56); expect(x).toBeLessThanOrEqual(w - 56); expect(y).toBeLessThan(height); });
      p.forEach((a, i) => p.slice(i + 1).forEach(b => expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeGreaterThan(60)));
    });
  });
});

describe('Stany w rzutach', () => {
  it('daje utrudnienie, ułatwienie i pewną porażkę', () => {
    expect(rollEffect('attack', { poisoned: true, invisible: true })).toEqual({ adv: ['invisible'], dis: ['poisoned'], fail: [] });
    expect(rollEffect('save:DEX', { restrained: true, stunned: true })).toEqual({ adv: [], dis: ['restrained'], fail: ['stunned'] });
    expect(rollEffect('save:WIS', { poisoned: true, stunned: true })).toEqual({ adv: [], dis: [], fail: [] });
  });
  it('wyczerpanie działa od poziomu 1 w testach i od 3 w atakach i obronach', () => {
    expect(rollEffect('check', { exhaustion: 1 }).dis).toEqual(['exhaustion']);
    expect(rollEffect('attack', { exhaustion: 2 }).dis).toEqual([]);
    expect(rollEffect('save:CON', { exhaustion: 3 }).dis).toEqual(['exhaustion']);
    expect(rollEffect('', { exhaustion: 6, poisoned: true }).dis).toEqual([]);
    expect(rollEffect('check', undefined).dis).toEqual([]);
  });
  it('ułatwienie i utrudnienie znoszą się', () => {
    const fx = (adv, dis) => ({ adv, dis });
    expect(mixMode(0, fx([], ['a', 'b']))).toBe(-1);
    expect(mixMode(1, fx([], ['a', 'b']))).toBe(0);
    expect(mixMode(1, fx(['a'], []))).toBe(1);
    expect(mixMode(0, fx([], []))).toBe(0);
  });
});
