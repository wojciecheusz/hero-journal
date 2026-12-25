/* Rozpoznawanie nazw wpisów w notatkach Kroniki (P37).
   Poza pełną nazwą łapie też:
   - nazwę bez dopisku w nawiasie: „Valerius Thorne" dla `Valerius Thorne ("Złoty Język")`,
   - przydomek w cudzysłowie: „Złoty Język",
   - samo imię postaci, jeśli wskazuje dokładnie jedną: „Valerius",
   - polską odmianę: „Alistaira", „Elary", „Złotego Języka", „Thorne'a". */

const QUOTES = '"„”“';
/* Końcówki rzeczowników i przymiotników po odcięciu końcowej samogłoski */
const ENDINGS = ["iego","iemu","owie","owi","ego","emu","ami","ach","iej","iem","imi","ymi","ej","em","ie","ze","om","ów","ym","im","ia","ią","ię","iu","io","a","ą","e","ę","i","o","u","y"];
const ENDING = `(?:${ENDINGS.join('|')})`;
const VOWEL_END = /[aąeęioóuy]$/iu;

/* Pierwsze słowo, które nie jest imieniem: tytuły i określenia */
const TITLES = new Set(["arcymag","baron","biskup","brat","dama","doktor","dr","dziadek","elf","exarh","generał","hrabia","hrabina","inżynier","kapitan","kapłan","kapłanka","karczmarz","kowal","król","królowa","książę","księżna","księżniczka","kucharka","kucharz","kupiec","lord","lady","mag","matka","mistrz","mistrzyni","mnich","ojciec","pan","pani","prof","profesor","rycerz","sir","siostra","strażnik","uczeń","uczniowie","wódz","captain","king","queen","prince","princess","master","father","mother","brother","sister","the","old","young","black","white","red","professor"]);

const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* Wzorzec jednego słowa: dokładnie albo z polską końcówką */
function wordPattern(word) {
  if (!/^\p{L}+$/u.test(word)) return escape(word).replace(/["„”“]/g, `[${QUOTES}]`).replace(/['’]/g, "['’]");
  if (word.length < 3) return word;
  const inflected = `${word}(?:['’]?${ENDING})?`;
  return word.length > 3 && VOWEL_END.test(word) ? `(?:${inflected}|${word.slice(0, -1)}${ENDING})` : inflected;
}
const phrasePattern = phrase => phrase.split(/\s+/).map(wordPattern).join('\\s+');

const clean = s => s.replace(/\s+/g, ' ').trim();

/* Klucz z pierwszych dwóch liter (albo jednego innego znaku). Jeden wzorzec z setkami nazw
   przeglądał każdą w każdym miejscu tekstu, przez co długa kampania otwierała się z opóźnieniem. */
const PAIR = /^\p{L}{2}/u;
const startOf = s => {
  const two = s.slice(0, 2);
  if (PAIR.test(two)) return two.toLowerCase();
  const one = String.fromCodePoint(s.codePointAt(0));
  return QUOTES.includes(one) ? '"' : /['’]/.test(one) ? "'" : one.toLowerCase();
};
/* Koniec słowa. Zakresy zamiast \p{L}, bo taki wzorzec z flagą i składa się kilkanaście razy szybciej */
const WORD_END = '(?![0-9a-z\\u00c0-\\u024f])';
/* Miejsca, w których nazwa może się zacząć: początek słowa albo inny znak */
const STARTS = /[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu;

/* Dodatkowe nazwy, pod którymi wpis może paść w tekście */
function aliases(name, type) {
  const out = [];
  const base = clean(name.replace(/\([^)]*\)/g, ' '));
  if (base && base !== name) out.push(base);
  for (const [, quoted] of name.matchAll(/["„”“]([^"„”“]+)["„”“]/gu)) if (clean(quoted).length >= 4) out.push(clean(quoted));
  if (type === 'npc') {
    const words = base.split(' ');
    const first = words[0];
    if (words.length > 1 && /^\p{Lu}\p{L}{3,}$/u.test(first) && !/[yi]$/u.test(first) && !TITLES.has(first.toLowerCase())) out.push(first);
  }
  return out;
}

/**
 * @param {Array<{name:string, tab:string, type:string}>} entities – przy tej samej nazwie wygrywa późniejszy
 * @returns {{byStart:Map<string, Array>}|null} nazwy pogrupowane po początku, w grupie od najdłuższej
 */
export function buildLinkMatcher(entities) {
  const exact = new Map();
  for (const e of entities) if (clean(e.name || '').length > 1) exact.set(clean(e.name).toLowerCase(), e);

  /* Skrót pasujący do dwóch różnych wpisów nie wskazuje żadnego */
  const short = new Map();
  for (const e of exact.values()) for (const a of new Set(aliases(clean(e.name), e.type))) {
    const key = a.toLowerCase();
    if (exact.has(key)) continue;
    short.set(key, short.has(key) && short.get(key)?.entity !== e ? null : { phrase: a, entity: e });
  }

  const candidates = [
    ...[...exact.values()].map(entity => ({ phrase: clean(entity.name), entity })),
    ...[...short.values()].filter(Boolean),
  ].sort((a, b) => b.phrase.length - a.phrase.length);
  if (!candidates.length) return null;
  const byStart = new Map();
  for (const c of candidates) {
    const key = startOf(c.phrase);
    if (!byStart.has(key)) byStart.set(key, []);
    byStart.get(key).push(c);
  }
  return { byStart };
}

/** Dzieli tekst na kawałki: zwykły tekst (string) i trafienia ({ text, entity }). */
export function splitByLinks(text, matcher) {
  if (!text) return [];
  if (!matcher) return [text];
  const out = [];
  let last = 0;
  for (const { index } of text.matchAll(STARTS)) {
    if (index < last) continue;
    for (const cand of matcher.byStart.get(startOf(text.slice(index, index + 2))) || []) {
      cand.re ||= new RegExp(`(?:${phrasePattern(cand.phrase)})${WORD_END}`, 'iuy');
      cand.re.lastIndex = index;
      const found = cand.re.exec(text)?.[0];
      if (!found) continue;
      /* Pospolite słowo małą literą („jony" dla postaci Jon) */
      const isName = ['npc', 'location', 'faction'].includes(cand.entity.type);
      if (isName && found.toLowerCase() !== cand.entity.name.toLowerCase() && found[0] !== found[0].toUpperCase()) break;
      if (index > last) out.push(text.slice(last, index));
      out.push({ text: found, entity: cand.entity });
      last = index + found.length;
      break;
    }
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/* Wpisy wspomniane w sesji; sesje są niezmienne, więc wynik trzymamy przy obiekcie sesji */
const cache = new WeakMap();
function mentionedIn(session, matcher) {
  if (!cache.has(matcher)) cache.set(matcher, new WeakMap());
  const bySession = cache.get(matcher);
  if (!bySession.has(session)) {
    const text = `${session.title || ''}\n${session.notes || ''}`;
    bySession.set(session, new Set(splitByLinks(text, matcher).filter(p => p.entity).map(p => p.entity)));
  }
  return bySession.get(session);
}

/** Sesje, w których pada nazwa wpisu { tab, name } */
export function sessionsMentioning(sessions, matcher, { tab, name }) {
  if (!matcher) return [];
  return sessions.filter(s => [...mentionedIn(s, matcher)].some(e => e.tab === tab && e.name === name));
}

/* Lista wpisów, do których prowadzą linki z notatek; ta sama nazwa → wygrywa późniejsza lista */
export function linkableEntities({ factions, npcs, locations, quests, inventory, skills }) {
  const of = (list, tab, type) => list.filter(e => e.name).map(e => ({ name: e.name, tab, type }));
  return [
    ...of(factions, "factions", "faction"), ...of(npcs, "npcs", "npc"), ...of(locations, "locations", "location"), ...of(quests, "quests", "quest"),
    ...of(inventory, "inventory", "inventory"), ...of(skills, "skills", "skill"),
  ];
}
