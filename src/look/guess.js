import { normalize } from '../utils/search';

/* Uniwersalna grafika dla wpisu bez własnej: najpierw słowa z nazwy (i roli),
   potem rodzaj wpisu. Tylko tryb pixel art; gracz może wybrać inną albo żadną.
   Słowa bez polskich znaków, dopasowane od początku wyrazu; „=” to cały wyraz. */
const W = (id, words) => [id, new RegExp(words.split(' ').map(w => (w[0] === '=' ? `\\b${w.slice(1)}\\b` : `\\b${w}`)).join('|'))];

const PLACES = [
  W('karczma', 'karczm gospod oberz zajazd tawern tavern =inn'), W('cmentarz', 'cmentar nekropol krypt grobow kurhan mogil cemeter graveyard crypt tomb'),
  W('swiatynia', 'swiatyn kosciol kaplic klasztor opactw sanktuar temple church shrine monaster abbey'), W('wieza', 'wieza wiezy wieze baszt latarni tower lighthouse'),
  W('zamek', 'zamek zamk twierdz fort palac cytadel warown castle =keep palace citadel'), W('port', '=port =portu portow przystan =dok =doki =dokow stocz harbor harbour dock'),
  W('jaskinia', 'jaskin grot pieczar cave cavern grotto'), W('loch', 'loch podziem kanal kopaln wiezien labirynt dungeon sewer =mine prison labyrinth'),
  W('sklep', 'sklep targ kram kuzni warsztat stragan bazar shop market store smith workshop'), W('oboz', 'oboz obozo camp'), W('bagno', 'bagn bagien moczar trzesawisk swamp marsh'),
  W('pustynia', 'pustyn wydm desert dune'), W('gory', '=gora =gory gorski szczyt przelecz wulkan mountain peak volcano'), W('most', '=most =mostu mostow =brod bridge =ford'),
  W('ruiny', 'ruin zgliszcz'), W('wioska', 'wiosk =wies osad village hamlet'), W('las', '=las =lasu =lasy lasek lesn =bor =boru puszcz =gaj =gaju kniej forest wood grove'),
  W('miasto', 'miast grod stolic dzielnic city town capital district'), W('dom', '=dom =domu domek domost chat dwor kamienic rezydenc posiadlos house cottage manor =hut'),
];
const PLACE_TYPE = { settlement: 'wioska', dungeon: 'loch', wilderness: 'las', building: 'dom', ruins: 'ruiny', landmark: 'pomnik', other: 'podroz' };

const ITEMS = [
  W('sztylet', 'sztylet noz nozyk dagger knife'), W('topor', 'topor siekier axe'), W('mlot', 'mlot maczug bulaw korbacz hammer mace maul flail club'), W('luk', '=luk =luku kusz strzal =belty =beltow =bow crossbow arrow =bolt =bolts'),
  W('kostur', 'kostur lask kij staff quarterstaff'), W('rozdzka', 'rozdzk rozg berl =wand =rod'), W('miecz', 'miecz rapier szabl szpad ostrz sword scimitar saber blade'),
  W('helm', 'helm helmet kaptur'), W('tarcza', 'tarcz puklerz shield buckler'), W('plaszcz', 'plaszcz peleryn szat ubran cloak cape robe clothes'), W('buty', 'buty butow trzewik boots shoes'), W('zbroja', 'zbroj pancerz kolczug napiersnik armor armour mail plate'),
  W('zwoj', 'zwoj pergamin scroll'), W('mapa', '=mapa =mapy =map'), W('list', '=list =listu listy letter pismo glejt'), W('ksiega', 'ksieg ksiazk dziennik notes grimuar book tome journal'),
  W('mikstura', 'mikstur eliksir napoj trucizn oliw =olej fiolk butelk potion elixir poison oil vial flask'), W('pierscien', 'pierscien sygnet obracz =ring'), W('amulet', 'amulet naszyjnik wisior talizman medalion necklace pendant talisman'),
  W('klucz', 'klucz wytrych =key'), W('klejnot', 'klejnot krysztal kamien rubin szmaragd diament perl gem crystal stone ruby emerald diamond pearl'), W('sakiewka', 'sakiew monet =zloto =zlota mieszek coin =gold purse pouch'),
  W('skrzynia', 'skrzyn kufer szkatul chest =box'), W('lutnia', 'lutni flet harf bebn instrument lute flute harp drum'), W('pochodnia', 'pochodni latarni swiec lamp torch lantern candle'),
  W('kufel', 'kufel piwo piwa wino wina racj jedzen chleb beer wine ration food bread'), W('plecak', 'plecak torb worek zestaw ekwipun backpack =bag =sack =kit'), W('narzedzia', 'narzedz tools'),
];
const ITEM_TYPE = { general: 'plecak', weapon: 'miecz', armor: 'zbroja', shield: 'tarcza', spell_scroll: 'zwoj', wondrous: 'klejnot', consumable: 'mikstura', tool: 'narzedzia', other: 'skrzynia' };

/* Postaci: obrazek kobiety lub mężczyzny tylko przy słowie, które to mówi */
const PEOPLE = [
  W('smok', 'smok smocz dragon'), W('wampir', 'wampir vampire'), W('szkielet', 'szkielet nieumar =licz =licza skeleton undead lich'), W('demon', 'demon diab czart devil fiend'), W('duch', '=duch =ducha zjaw widm upior ghost spirit specter'),
  W('pajak', 'pajak pajecz spider'), W('wilk', '=wilk =wilki wilkol wolf werewolf'), W('goblin', 'goblin kobold'), W('ork', '=ork =orka =orkowie orczy =orc'),
  W('krolowa', '=krolowa =krolowej ksiezn queen princess duchess'), W('krol', '=krol =krola =ksiaze wladca king prince duke'), W('czarodziejka', 'czarodziejk czarownic wiedzm sorceress witch'), W('mag', '=mag =maga arcymag =alchemik =alchemika czarodziej czarnoksiez mage wizard warlock sorcerer'),
  W('kaplanka', 'kaplank mniszk priestess nun'), W('rycerka', 'rycerk paladynk wojowniczk'), W('lowczyni', 'lowczyn tropicielk huntress'), W('druid', '=druid =druida =druidem'), W('bard', '=bard =barda minstrel muzyk'),
  W('karczmarz', 'karczmarz oberzyst innkeeper bartender'), W('kupiec', 'kupiec kupca handlarz sklepikarz merchant trader shopkeeper'), W('straznik', 'straznik =straz kapitan zolnierz guard soldier captain watchman'),
  W('barbarzynca', 'barbarzyn barbarian'), W('wojownik', 'wojownik rycerz paladyn najemnik warrior knight fighter mercenary'), W('lotrzyk', 'lotr zlodzie zabojc szpieg skrytoboj przemytni konspirator rogue thief assassin spy'),
  W('staruszka', '=staruszka =starucha babcia babuni wrozk znachork'), W('krasnolud', 'krasnolud dwarf'), W('niziolek', 'niziol gnom halfling gnome'), W('elf', '=elf =elfa =elfka elfi elven'),
];
const EVENTS = [
  W('uczta', 'uczt =bal =balu wesel swiet urodzin feast ball wedding festival'), W('bitwa', 'bitw =walka =walki starci wojn potyczk zasadzk atak battle fight war ambush attack siege'), W('sledztwo', 'sledztw zagad tajemnic trop poszlak szukan zagin investigat myster clue missing'),
  W('portal', 'portal przejsci brama wrota gate'), W('rytual', 'rytual rytu kult ofiar ritual cult sacrifice'), W('czaszka', 'smierc smierci zmarl pogrzeb zabic death dead funeral kill'), W('skrzynia', 'skarb =lup =lupy treasure loot heist'),
  W('podroz', 'podroz droga drodze wypraw szlak ucieczk journey road travel trek escape'), W('narada', 'narad plan spotkani rozmow council meeting plan'),
];
const SCHOOL = { abjuration: 'odpychanie', conjuration: 'przywolywanie', divination: 'wieszczenie', enchantment: 'oczarowanie', evocation: 'wywolywanie', illusion: 'iluzja', necromancy: 'nekromancja', transmutation: 'przemiana', other: 'rozdzka' };
const FACTION = { order: 'zakon', guild: 'gildia', cult: 'kult', government: 'rzad', military: 'armia', criminals: 'przestepcy', merchants: 'kupcy', religious: 'wiara', political: 'polityka', other: 'inna' };

const find = (rules, ...text) => { const t = normalize(text.filter(Boolean).join(' ')); return rules.find(([, re]) => re.test(t))?.[0]; };

export function guessId(kind, e) {
  switch (kind) {
    case 'locations': return find(PLACES, e.name) || PLACE_TYPE[e.type] || 'podroz';
    case 'inventory': return find(ITEMS, e.name) || ITEM_TYPE[e.type] || 'plecak';
    case 'npcs': return find(PEOPLE, e.role) || find(PEOPLE, e.name) || 'nieznajomy';
    case 'factions': return FACTION[e.type] || 'inna';
    case 'spells': return SCHOOL[e.school] || 'rozdzka';
    case 'skills': return 'umiejetnosc';
    case 'quests': return find(EVENTS, e.name) || 'zlecenie';
    case 'sessions': return find(EVENTS, e.title) || 'kosc';
    default: return null;
  }
}
