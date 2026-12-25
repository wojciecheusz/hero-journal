/* Zestaw uniwersalny (pixel art): nazwy w kolejności bez znaczenia, miejsce w arkuszu
   podaje zestaw.json. Nowa grafika: rysunek w scripts/pixelart, zestaw.py, wiersz tutaj. */
const S = {
  emblem: {
    zakon: ['Zakon', 'Order'], gildia: ['Gildia', 'Guild'], kult: ['Kult', 'Cult'], rzad: ['Rząd', 'Government'],
    armia: ['Armia', 'Army'], przestepcy: ['Przestępcy', 'Criminals'], kupcy: ['Kupcy', 'Merchants'], wiara: ['Wiara', 'Faith'],
    polityka: ['Polityka', 'Politics'], inna: ['Róża wiatrów', 'Compass rose'],
  },
  item: {
    miecz: ['Miecz', 'Sword'], sztylet: ['Sztylet', 'Dagger'], topor: ['Topór', 'Axe'], mlot: ['Młot', 'Hammer'],
    luk: ['Łuk', 'Bow'], kostur: ['Kostur', 'Staff'], rozdzka: ['Różdżka', 'Wand'], zbroja: ['Zbroja', 'Armour'],
    helm: ['Hełm', 'Helmet'], tarcza: ['Tarcza', 'Shield'], plaszcz: ['Płaszcz', 'Cloak'], buty: ['Buty', 'Boots'],
    zwoj: ['Zwój', 'Scroll'], ksiega: ['Księga', 'Book'], mikstura: ['Mikstura', 'Potion'], pierscien: ['Pierścień', 'Ring'],
    amulet: ['Amulet', 'Amulet'], klejnot: ['Klejnot', 'Gem'], klucz: ['Klucz', 'Key'], plecak: ['Plecak', 'Backpack'],
    sakiewka: ['Sakiewka', 'Coin purse'], skrzynia: ['Skrzynia skarbów', 'Treasure chest'], narzedzia: ['Narzędzia', 'Tools'], mapa: ['Mapa', 'Map'],
    list: ['List', 'Letter'], lutnia: ['Lutnia', 'Lute'], pochodnia: ['Pochodnia', 'Torch'], kufel: ['Kufel', 'Tankard'],
  },
  place: {
    wioska: ['Wioska', 'Village'], miasto: ['Miasto', 'City'], zamek: ['Zamek', 'Castle'], wieza: ['Wieża maga', 'Mage’s tower'],
    swiatynia: ['Świątynia', 'Temple'], sklep: ['Sklep', 'Shop'], dom: ['Dom', 'House'], loch: ['Loch', 'Dungeon'],
    jaskinia: ['Jaskinia', 'Cave'], las: ['Las', 'Forest'], gory: ['Góry', 'Mountains'], ruiny: ['Ruiny', 'Ruins'],
    cmentarz: ['Cmentarz', 'Graveyard'], port: ['Port', 'Harbour'], oboz: ['Obóz', 'Camp'], bagno: ['Bagno', 'Swamp'],
    pomnik: ['Obelisk', 'Obelisk'], pustynia: ['Pustynia', 'Desert'], most: ['Most', 'Bridge'],
  },
  person: {
    wojownik: ['Wojownik', 'Warrior'], rycerka: ['Rycerka', 'Lady knight'], straznik: ['Strażnik', 'Guard'], barbarzynca: ['Barbarzyńca', 'Barbarian'],
    lowczyni: ['Łowczyni', 'Huntress'], lotrzyk: ['Łotrzyk', 'Rogue'], mag: ['Mag', 'Wizard'], czarodziejka: ['Czarodziejka', 'Sorceress'],
    kaplanka: ['Kapłanka', 'Priestess'], druid: ['Druid', 'Druid'], bard: ['Bard', 'Bard'], kupiec: ['Kupiec', 'Merchant'],
    karczmarz: ['Karczmarz', 'Innkeeper'], krol: ['Król', 'King'], krolowa: ['Królowa', 'Queen'], elf: ['Elf', 'Elf'],
    krasnolud: ['Krasnolud', 'Dwarf'], niziolek: ['Niziołek', 'Halfling'], staruszka: ['Staruszka', 'Old woman'], nieznajomy: ['Nieznajomy', 'Stranger'],
    ork: ['Ork', 'Orc'], goblin: ['Goblin', 'Goblin'], szkielet: ['Szkielet', 'Skeleton'], wampir: ['Wampir', 'Vampire'],
    duch: ['Duch', 'Ghost'], demon: ['Demon', 'Demon'], wilk: ['Wilk', 'Wolf'], pajak: ['Pająk', 'Spider'],
    smok: ['Smok', 'Dragon'],
  },
  event: {
    kosc: ['Kość k20', 'd20'], bitwa: ['Bitwa', 'Battle'], podroz: ['Podróż', 'Journey'], narada: ['Narada', 'Council'],
    uczta: ['Uczta', 'Feast'], sledztwo: ['Śledztwo', 'Investigation'], zlecenie: ['Zlecenie', 'Notice'], rytual: ['Rytuał', 'Ritual'],
    portal: ['Portal', 'Portal'], czaszka: ['Czaszka', 'Skull'],
  },
  magic: {
    odpychanie: ['Odpychanie', 'Abjuration'], przywolywanie: ['Przywoływanie', 'Conjuration'], wieszczenie: ['Wieszczenie', 'Divination'], oczarowanie: ['Oczarowanie', 'Enchantment'],
    wywolywanie: ['Wywoływanie', 'Evocation'], iluzja: ['Iluzja', 'Illusion'], nekromancja: ['Nekromancja', 'Necromancy'], przemiana: ['Przemiana', 'Transmutation'],
    umiejetnosc: ['Umiejętność', 'Ability'],
  },
};
export const GENERICS = Object.entries(S).flatMap(([group, list]) => Object.entries(list).map(([id, [pl, en]]) => ({
  id, pl, en, kind: group === 'magic' ? 'emblem' : group, sheet: true, plate: ['emblem', 'magic', 'item'].includes(group) || id === 'kosc',
})));
