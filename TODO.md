# Lista zadań — Hero Journal

## Do zrobienia
<!-- Zadania oczekujące na wykonanie -->

### ✅ P59 — Grafiki w pixel arcie (2026-12-25) — UKOŃCZONE
- [x] Ustawienia → Grafiki: „Ryciny” (domyślne, bez zmian) albo „Pixel art”. Każdy styl ma własne barwy i tła.
- [x] Uniwersalny zestaw 105 grafik: postacie i stwory, miejsca w rzucie izometrycznym, przedmioty, wydarzenia, znaki frakcji i szkół magii.
- [x] Dobór sam z nazwy, roli i rodzaju wpisu (`look/guess.js`); w edycji wpisu można wybrać inną grafikę albo żadną.
- Nowa grafika: rysunek w `scripts/pixelart`, `python3 scripts/pixelart/zestaw.py`, wiersz w `look/zestaw.js`.

### ✅ P58 — Poprawki po przeglądzie przy 50 wpisach
- Manuskrypt, lista Kroniki: numer sesji nie łamie się na dwie linie.
- Mapa powiązań: długie nazwy skracają się po trzech liniach, a przy dużej frakcji podpisy nie nachodzą na siebie.

### ✅ P57 — Kontrola synchronizacji (2026-12-25) — UKOŃCZONE
- [x] Samo otwarcie aplikacji nie oznacza już listy bohaterów jako zmienionej.
- [x] Zapis w trakcie pracy sprawdza chmurę (`saveChecked`); obca zmiana trafia do kopii, a bez połączenia nic nie idzie w ciemno.
- [x] Po przerwie dłuższej niż minuta aplikacja sama pobiera zmiany z innego urządzenia.
- [x] `twoDevices.test.js`: losowe zmiany na dwóch urządzeniach, nic nie ginie po cichu.

### ✅ P56 — Zmiany na dwóch urządzeniach naraz (2026-12-25) — UKOŃCZONE
- [x] Gdy to samo zmieni się tu i w chmurze, wygrywa urządzenie, a wersja z chmury trafia do codziennych kopii
      (`backups.js`: `losingHeroes`, `saveLosing`). Ta sama treść nie jest już zgłaszana jako kolizja.

### ✅ P55 — „Do ustalenia” (2026-12-25) — UKOŃCZONE
- [x] Podręczne → Ostatnio: pola z „?” oraz pytania z opisów i notatek, najpierw z ostatnich sesji
      (`recap.js`: `toLearn`, `questionsIn`). Tylko odczyt: pozycja znika po uzupełnieniu wpisu.

### ✅ P54 — Start bez internetu (2026-12-25) — UKOŃCZONE
- [x] Po zmianach zrobionych bez internetu ponowne uruchomienie bez internetu zatrzymywało się na ekranie
      ładowania (`setDoc` bez połączenia nigdy się nie kończy). `syncNow` czeka najwyżej 8 s, a po powrocie
      internetu synchronizacja nadrabia się sama, gdy nic nie jest otwarte.
- [x] Spóźniony zapis nie oznacza już nowszej zmiany jako wysłanej.

### ✅ P53 — „Co nowego” (2026-12-25) — UKOŃCZONE
- [x] Pomoc → „Co nowego”: lista nowości, każda z przyciskiem „Pokaż”. Kropka przy pomocy znika po otwarciu.
      Przy następnych nowościach zmienić `NEWS` w `look/news.js` i listę `news` w `texts.js`.

### ✅ P52 — Stany w rzutach i ściąga z akcji (2026-12-25) — UKOŃCZONE
- [x] Kości: stany i wyczerpanie same dają ułatwienie, utrudnienie albo porażkę (`fight.js`: `rollEffect`,
      `mixMode`), powód widać przy wyniku, a przełącznik to wyłącza.
- [x] „Co mogę zrobić w turze?” w bloku walki: krótka lista akcji.

### ✅ P51 — Szybkie linki przy długiej kampanii (2026-12-25) — UKOŃCZONE
- [x] `utils/entityLinks.js`: nazwy pogrupowane po pierwszych literach zamiast jednego
      wzorca z setkami nazw. Te same wyniki, przy 150 postaciach kilka razy szybciej.

### ✅ P50 — Pisma bez internetu i sprawna aktualizacja (2026-12-25) — UKOŃCZONE
- [x] Pisma leżą w `src/fonts/` (OFL) zamiast na serwerze Google: od drugiego otwarcia aplikacji
      CSP blokowało ich pobieranie przez service worker i style traciły swoje kroje.
- [x] `utils/appUpdate.js`: po powrocie do aplikacji sprawdza nową wersję i odświeża się,
      gdy nic nie jest otwarte; brakujący plik starej wersji też kończy się odświeżeniem.

### ✅ P49 — Mapa powiązań (2026-12-25) — UKOŃCZONE
- [x] Świat → przycisk obok Filtrów: frakcje z członkami wokół, niżej postacie bez frakcji
      (`look/worldmap.js`, `look/MapView.jsx`). Dotknięcie znaku pokazuje jego wątki:
      linia ciągła z pól karty, przerywana z opisów.

### ✅ P48 — Kronika dla drużyny (2026-12-25) — UKOŃCZONE
- [x] „Udostępnij” przy wpisie w Podręcznych → Ostatnio oraz w Ustawieniach dla całej Kroniki
      (`look/share.js`): systemowe okno iPada, a bez niego schowek.
- [x] Cała Kronika jako jeden plik HTML do czytania i druku. Wychodzą tylko tytuły, daty i notatki.

### ✅ P47 — Bezpieczniejsze PŻ i opisane stany (2026-12-25) — UKOŃCZONE
- [x] Obrażenia i leczenie z klawiatury liczb mają „Cofnij”; spadek do 0 PŻ sam otwiera tryb Walka,
      a leczenie z zera kasuje rzuty przeciw śmierci.
- [x] Okno stanów opisuje, co każdy stan robi (`look/ConditionsView.jsx`), a włączone stany widać też
      przy kościach. Stany, które odbierają działanie, przerywają koncentrację.

### ✅ P46 — Pomocnik walki: tura i koncentracja (2026-12-25) — UKOŃCZONE
- [x] Podręczne → Kości: runda, akcja, akcja dodatkowa, reakcja; „Nowa tura” odnawia wszystkie
      (`look/fight.js`, stan tylko na urządzeniu w `hjfight:…`).
- [x] Użycie czaru z koncentracją włącza ją, obrażenia podpowiadają test z policzonym ST,
      a spadek do 0 PŻ przerywa. Koncentrację widać przy stanach bohatera.

### ✅ P45 — „Ostatnio”: przypomnienie przed sesją (2026-12-25) — UKOŃCZONE
- [x] Podręczne → Ostatnio: trzy ostatnie wpisy Kroniki, zadania w toku z najbliższym celem,
      postacie i miejsca z tych wpisów, stan bohatera (rany, stany, zużyte ładunki i komórki).
- [x] Link dotknięty w panelu zamyka panel i odsłania wpis.

### ✅ P44 — Nazwy z notatek bez własnego wpisu (2026-12-25) — UKOŃCZONE
- [x] Podręczne → Szukaj podpowiada nazwy własne z Kroniki i opisów, które nie mają karty
      (`look/names.js`): łączy odmiany („Alyssa”, „Alyssy”), pokazuje fragmenty tekstu.
- [x] Jednym dotknięciem otwiera nową postać, miejsce albo frakcję z wpisaną nazwą;
      „Pomiń na stałe” zapamiętuje urządzenie (`hjskip:…`).

### ✅ P43 — Ostatnio usunięte i codzienne kopie (2026-12-25) — UKOŃCZONE
- [x] Usunięty wpis trafia do listy na urządzeniu (`look/trash.js`, klucz `hjtrash:…`,
      100 wpisów) i wraca z Ustawień, także po zamknięciu aplikacji.
- [x] Kopia bohatera raz dziennie oraz przed wyczyszczeniem i usunięciem
      (`utils/backups.js`, IndexedDB `hj-backups`, 14 dni). Bez chmury.
- [x] Wczytanie kopii tworzy nowego bohatera z dopiskiem, niczego nie nadpisuje.

### ✅ P42 — Kości w Podręcznych (2026-12-25) — UKOŃCZONE
- [x] Strona „Kości” (`look/DicePage.jsx`, rachunki w `look/dice.js`): testy umiejętności,
      obrony, cechy, inicjatywa, własna pula kości, ułatwienie i utrudnienie.
- [x] Ataki i zdolności: premia i obrażenia z broni oraz rzuty wyczytane z opisów.
      Po naturalnej 20 obrażenia tej broni mają podwojone kości.
- [x] „Rzuć k20” na klawiaturze liczb przy umiejętności, obronie, cesze i inicjatywie.
- [x] Rzuty nie zmieniają danych bohatera. Stary `features/dice/DiceRoller.jsx` bez zmian.

### ✅ P41 — Podręczne: szybka notatka i szukanie wszędzie (2026-12-25) — UKOŃCZONE
- [x] Pióro obok pomocy (każdy styl, każdy ekran) otwiera boczny panel `look/Handy.jsx`.
- [x] Notatka: dopisek do wpisu Kroniki z dziś lub z wczoraj, inaczej nowy wpis. Niezapisany
      tekst czeka na urządzeniu (`hjdraft:…:quick`), po zapisie działa „Cofnij”.
- [x] Szukaj wszędzie: wszystkie działy naraz, z fragmentem tekstu (`look/handyLib.js`, testy).
- [x] Data nowego wpisu liczona lokalnie (po północy był jeszcze wczorajszy dzień).

### ✅ P40 — Poprawki po audycie nowego wyglądu (2026-12-22) — UKOŃCZONE
- [x] Edycja: „Zapisz” dołącza wpisany, niedodany tag i cel. Stary szkic nie nadpisuje
      nowszych zmian, przy różnicy okno pyta o wersję (`packDraft`, `openDraft`).
- [x] Własna rycina zostaje przy wpisie po zmianie nazwy (`keepArt`), a wszystkie
      ryciny są w pamięci offline (`vite.config.js`).
- [x] Układ: większe pola na Postaci, stałe zakładki, długie nazwy i liczby,
      ścieżka Kroniki, etykiety Powiązań, cele zadań, kontrast jasnych Gwiazd.
- [x] Puste listy zapraszają do dodania wpisu, reset proponuje pobranie kopii.

### ✅ P39 — Nowy wygląd na iPada: trzy style (2026-12-22) — UKOŃCZONE
- [x] `src/look/`: nowy interfejs obok starego, na tych samych danych. Style
      Mroczne fantasy, Iluminowany manuskrypt, Magia i gwiazdy (każdy z własnym
      układem, jasny i ciemny), wybór w Ustawieniach, zapis w `hj_look`.
- [x] Biblioteka rycin (`look/art.js`, pliki w `look/art/`): instrukcja dodawania
      na górze `art.js`. Wpis może mieć własny wybór w polu `image`.
- [x] Edycja na iPadzie: okno nad klawiaturą, własna klawiatura liczb, szkic
      zapisywany na urządzeniu (`hjdraft:…`).
- [x] Poprzedni wygląd zostaje w rezerwie („Poprzedni wygląd” w Ustawieniach)
      i nadal działa na telefonie.

### ✅ P38 — Linki w całym Świecie (2026-12-22) — UKOŃCZONE
- [x] Nazwy w opisach i polach postaci, miejsc i frakcji są linkami do innych
      wpisów (`shared/Links.jsx`, dane z `LinksContext`); wpis nie linkuje do siebie.
- [x] Frakcje też są linkowane, również w Kronice.
- [x] „Pojawia się w Kronice” na karcie: sesje, w których pada nazwa wpisu.
- [x] Przejście z linku czyści wyszukiwanie i filtry, które ukryłyby wpis,
      i przewija tylko raz (wcześniej przy każdej zmianie listy).

### ✅ P37 — Linki dla odmienionych imion i czytelna góra ekranu na iPadzie (2026-12-22) — UKOŃCZONE
- [x] `utils/entityLinks.js`: linki w Kronice łapią polską odmianę („Alistaira”,
      „Valerius'a Thorne'a”), nazwę bez dopisku w nawiasie, przydomek z cudzysłowu
      i samo imię postaci (tylko gdy wskazuje jedną). Koniec z linkami w środku
      słów („pas-jon-at”). Testy w `__tests__/entityLinks.test.js`.
- [x] Stuknięcie w link nie włącza już przy okazji edycji notatki.
- [x] iPad (aplikacja z ekranu początkowego): 18px zapasu pod paskiem stanu,
      bo iPadOS 27 rozmywa górę nagłówka.
- [ ] Potwierdzić górę ekranu na iPadzie.

### ✅ P36 — Pole daty w Kronice wychodziło poza kartę na iPadzie (2026-12-22) — UKOŃCZONE
Zgłoszenie: zrzut z iPada A16 (Safari/PWA) po wdrożeniu P35.
- [x] Ramka i odstępy przeniesione z natywnego pola daty na otoczkę, bo Safari
      dolicza je do szerokości pola; data wyrównana do lewej, ta sama wysokość
      co pole tytułu.
- [x] Potwierdzone na iPadzie (w Chromium błąd nie występuje sam z siebie).

### ✅ P35 — Dopracowanie widoku na iPadzie: Kronika i Zadania (2026-12-22) — UKOŃCZONE
Zgłoszenie: główne urządzenie to iPad A16; Kronika i Zadania odstawały od reszty.
- [x] Kronika: wspólny pasek narzędzi (wyszukiwarka + „Nowy wpis”), karty
      `EntityCard` w siatce, data słownie (`utils/dates.js`), edycja w karcie
      z zapisem na bieżąco, usuwanie w dwóch krokach.
- [x] Zadania: wyszukiwarka, karty w grupach według statusu, status zmieniany
      stuknięciem w plakietkę, kroki w karcie (pola dotyku 44px), dodawanie
      i edycja w `EntityEditModal`. Format zapisanych danych bez zmian.
- [x] Drobiazgi: większe podpisy i jaśniejsze ikony dolnej nawigacji, „Zmień
      bohatera” bez ucinania, podzakładki na pełną szerokość poniżej 1024px,
      kreski nad Ś i Ć w „Rzuty vs śmierć” (ucinał je `overflow: hidden`).
- [x] Pomoc i teksty PL/EN, test `__tests__/dates.test.js`.
- [x] Weryfikacja w Chromium: 1180×820, 820×1180, 390×844, bez poziomego
      przewijania i błędów konsoli. Do potwierdzenia na prawdziwym iPadzie.

### ✅ P34 — Zakładki główne na górnym pasku aplikacji (2026-10-06) — UKOŃCZONE
Zgłoszenie: nawigacja w sidebarze zabiera miejsce, przez co panel Życia trzeba przewijać.
- [x] `app/AppBar.jsx` (≥1024px): górny pasek nad obszarem roboczym — Postać,
      Wyposażenie, Świat, Kronika, Zadania (ikona + podpis; przy 1024–1279px
      ikona nad podpisem) + pomoc / wsparcie / ustawienia jako same ikony.
- [x] Sidebar = tożsamość + panel Życia (bez nawigacji i stopki); usunięte
      style `.sb-nav*` / `.sb-foot*`.
- [x] Podzakładki przyklejone pod górnym paskiem (`--hj-appbar-h`), popover
      ustawień pod paskiem po prawej; safe-area iPada. `.hj-root` ma
      `overflow-x: clip` (hidden psuło `position: sticky`).
- [x] Tryb kompaktowy dla niskich ekranów (≤800px wysokości), etykiety stanów
      i przyciski odpoczynku bez łamania wierszy.
- [x] Weryfikacja: panel Życia bez przewijania przy 1024×768, 1366×768,
      1180×820 (iPad), 1920×1080 i 3840×2160; zakładki bez obcinania 1024px–4K;
      podzakładki przyklejają się dokładnie pod paskiem; mobile bez zmian
      (dolna nawigacja, brak poziomego przewijania).

### ✅ P33 — Awans: ręczne wpisanie nowego maks. PŻ po fizycznym rzucie (2026-10-06) — UKOŃCZONE
Zgłoszenie: gracz rzuca kością fizycznie i wpisuje nowe maksymalne PŻ.
- [x] Okno awansu (`hero/VitalsModals.jsx`): pole „Nowe maksymalne PŻ” (puste,
      klawiatura numeryczna), podpowiedź „Rzuć d8 + KON i dodaj do obecnego
      maksimum (X)”, przycisk „Średnia: N” dla grających bez rzutu, na bieżąco
      przyrost lub ostrzeżenie, gdy wartość jest niższa niż obecna; „Zatwierdź”
      aktywne dopiero po wpisaniu wartości.
- [x] `levelUp()` przyjmuje `newMaxHp`; bieżące PŻ rosną o przyrost maksimum
      i nie przekraczają nowego maksimum — testy w `__tests__/character.test.js`.
- [x] Pomoc (PL/EN) opisuje wpisywanie PŻ po rzucie.

### ✅ P32 — Motywy: usunięcie 6, scalenie Arkany z Cienistą Otchłanią, audyt czytelności (2026-10-06) — UKOŃCZONE
- [x] Usunięte: Świt, Drewno, Feywild, Wieczny, Gniew, Łąka; Cienista Otchłań
      scalona z Arkaną (granat + złoto, jaśniejszy tekst). Zostało 5: Arkana,
      Pergamin, Kość, Loch, Wschód. Zapisany usunięty motyw → najbliższy
      (`THEME_MIGRATION` w `theme/themes.js`, `useTheme`).
- [x] Audyt kontrastu (WCAG) — przed: Arkana tekst pomocniczy 3.8:1, przygaszony
      2.0:1, obramowania pól 1.4:1; Pergamin akcent 3.1:1, czary 3.9:1, zieleń/
      czerwień stanów 1.6–2.9:1; Kość/Loch/C.O. przygaszony ~2.5–3.0:1, Loch
      czerwień 2.6:1. Po: wszystkie motywy spełniają progi (tekst ≥7, etykiety ≥6,
      pomocniczy ≥4.8, przygaszony ≥3.4, akcent/czary/stany ≥4.6, pola ≥2.3) —
      pilnuje test `__tests__/themes.test.js`.
- [x] Kolory stanów per motyw (`good/warn/bad` → `--hj-good/--hj-warn/--hj-bad`)
      zamiast ~70 kolorów wpisanych na sztywno w CSS (na Pergaminie były nieczytelne).
- [x] Ikony tematyczne na jasnym motywie przyciemniane (`--hj-icon-strength`,
      `color-mix` z kolorem tekstu).
- [x] Drobne etykiety Cinzel 400 → 600; ziarno tła (noise) zmniejszone w Kości,
      Lochu i Wschodzie (nie przykrywa tekstu); naprawione dziedziczenie
      `--hj-shadow-soft` z poprzedniego motywu.
- [x] Usunięte nieużywane ikony motywów (moon-star, tree-deciduous, sprout, flower).

### ✅ P31 — Relacja NPC „Martwy / Dead" (2026-10-06) — UKOŃCZONE
Powód: backup `hj_Khoro_Update_Lore.json` ma postać (Malrik) z relacją `dead`,
której aplikacja nie znała (pusta plakietka, brak w filtrze i w edycji).
- [x] Nowa relacja `dead` — etykiety PL „Martwy” / EN „Dead”, ikona Game Icons
      `tombstone` (`dead.svg`), szary kolor, wyciszony tytuł karty.
- [x] Filtr relacji i okno edycji obsługują „Martwy”; martwi na końcu listy
      (po przypiętych i żywych).

### ✅ P30 — Ikony Game Icons (2026-10-06) — UKOŃCZONE
Decyzja użytkownika: zestaw **Game Icons** (game-icons.net, CC BY 3.0), pobrany
przez publiczne API Iconify (serwis iconstack ma martwy backend — wpis MCP
`iconstack` usunięty z konfiguracji). Jeśli styl nie przypadnie do gustu — zmiana.
- [x] 108 ikon SVG w `src/assets/icons/game-icons/` (nazwa pliku = nazwa ikony),
      znormalizowane: tylko kształty, kolor z `currentColor`.
- [x] `shared/svgIcons.js` — wczytuje folder (`import.meta.glob`), parsuje do
      bezpiecznych kształtów (bez innerHTML) + testy; `Icon` rysuje plik SVG,
      a gdy go brak — liniową ikonę lucide (sterujące: zamknij, strzałki,
      plus/minus, edycja, pinezka, wyszukiwanie, filtry, ustawienia, pomoc).
- [x] Nowe nazwy semantyczne: `quest` (Zadania, zamiast błyskawicy), `charges`,
      `unknown` (zamiast znaku zapytania pomocy), `faction-*` (typy frakcji — ikona
      karty i filtrów), `cond-*` (okno stanów), `stat-*` (Atrybuty), `dmg-*`
      (zarezerwowane). Lupa i suwaki w pasku narzędzi.
- [x] Dostosowanie: margines 8% (optyczna równowaga z ikonami liniowymi),
      większe rozmiary w kluczowych miejscach, jaśniejsze odcienie `ICON_COLORS`
      pod pełne sylwetki; sprawdzone na motywie ciemnym (Arkana) i jasnym
      (Pergamin), iPad poziomo/pionowo.
- [x] Podpis autorów (CC BY) w menu Ustawień, `src/assets/icons/README.md`,
      `IKONY.md` przebudowany na tabelę nazwa → ikona → gdzie użyta.
- [x] Stopka sidebara (pomoc / wesprzyj / ustawienia) — same ikony, bez
      podpisów (prośba użytkownika); nazwy w `title` i `aria-label`.

### ✅ P29 — Pakiet poprawek UI z przeglądu na iPadzie A16 (zrzuty #1–#6, 2026-10-06) — UKOŃCZONE (bez F — ikony)
**Decyzje użytkownika (2026-10-06):** obserwacje [O] wchodzą do zakresu; EN w 100%
po angielsku, PL w 100% po polsku (poza treścią użytkownika); przedmioty: licznik
użyć + ładunki odnawiane; ikony (F) pomijamy — użytkownik dostarczy folder z ikonami;
kolejność wg uznania. Weryfikacja po każdej poprawce: lint/test/build + przegląd w
przeglądarce (iPad 1180×820 i 820×1180, 1366×768, 1920×1080, 2560×1440, 3840×2160,
telefon) z myślą o obsłudze palcami (cele dotykowe ≥44px, nic tylko na hover).
**Kolejność:** Faza 1 — sidebar i nakładki (D7, D8, D9, D4, D5, D6, D3, D1, D2);
Faza 2 — podzakładki i pasek narzędzi (A1–A4); Faza 3 — karty (B1–B4);
Faza 4 — Walka i wyposażenie (C1–C3); Faza 5 — język i dane (E1–E2).
Zrzuty z iPada A16 (viewport ~1180×820 poziomo) tylko ilustrują problemy.
Każda poprawka ma działać kompleksowo na PC: 1366×768, 1536×864, 1920×1080,
2560×1440, 3840×2160 (także przy skalowaniu Windows 125–200%), bez regresji
na tablecie/telefonie. Poprawki z audytu (P19) wstrzymane do odwołania.
Legenda: **[U]** = zgłoszone przez użytkownika, **[O]** = moja obserwacja ze
zrzutu/danych — do potwierdzenia.

**A. Struktura zakładek Equipment i World**
- [x] A1 [U] (#1) Equipment → podzakładki **Przedmioty / Zdolności / Czary**
      zamiast 3 kolumn obok siebie. Kliknięcie Equipment otwiera ostatnio
      używaną podzakładkę; cały obszar roboczy = jedna lista.
- [x] A2 [U] (#5) World → podzakładki **Postacie / Lokacje / Frakcje**, ten sam
      mechanizm (pamięć ostatniej podzakładki).
- [x] A3 [U] (#5) Pasek podzakładek na GÓRZE obszaru roboczego, wizualnie
      odróżniony od głównej nawigacji w sidebarze.
- [x] A4 [U] (#1, #5) Jeden wspólny pasek narzędzi na podzakładkę: **Szukaj**
      (także w Equipment, gdzie go dziś brak) + **Dodaj** + **Filtry**.
      Filtry (kategorie + tagi) domyślnie zwinięte; aktywne pokazane jako
      usuwalne chipy. Identyczny układ we wszystkich 6 podzakładkach.
      [O] dziś w Locations "+ ADD" w linii tytułu, w innych w osobnym rzędzie.
      Rozdzielczości: na ≤1366 jeden rząd z ikonami; od FHD pełne etykiety;
      lista kart w siatce o min. szerokości karty (QHD/4K: 2–3 kolumny kart,
      nigdy wąskie słupki), treść z max szerokością czytelnego tekstu.
      ✅ **Zrobione (faza 2):** `SubTabBar.jsx` na górze obszaru (Przedmioty/
      Zdolności/Czary, Postacie/Lokacje/Frakcje, z licznikami); ostatnia
      podzakładka pamiętana per urządzenie (`hooks/useLastSubtab.js`), stare
      adresy #/equipment i #/world-all przekierowują. Dolne menu mobilne = te
      same 5 pozycji co sidebar (bez szuflady). `shared/ListToolbar.jsx` w 6
      listach: szukaj (bez polskich znaków — `utils/search.js` + testy),
      Filtry (panel zwinięty, aktywne jako usuwalne chipy), Dodaj; w Czarach
      sortowanie + „Sloty czarów"; w Frakcjach doszedł filtr stosunku.
      Siatka `.entity-grid` (min. 18rem): iPad 2 kol., FHD 4, 4K 5; rozwinięta
      karta zajmuje cały wiersz. Usunięty widok 3 kolumn.

**B. Czytelność kart wpisów (Equipment + World)**
- [x] B1 [U] (#1, #5) Karty nieczytelne — tytuł w pełni widoczny (zawijanie do
      2 wierszy zamiast ucinania; [O] dziś "BŁOGOSŁA", "VAXIAN DC", dwie
      "KARCZMA "" nierozróżnialne), ikony pin/edytuj/rozwiń nie zjadają tytułu.
- [x] B2 [U] (#1, #5) Rozwinięty opis nie może zawijać się w wąski słupek ani
      robić ogromnego pola: pełna szerokość karty, szerokość linii ~65–80 zn.,
      długie opisy z limitem wysokości + "Pokaż więcej".
- [x] B3 [O] (#1, #5) Edytor tagów ("Suggested: + action…", "+ TAG") widoczny
      tylko w trybie edycji, nie na każdej karcie.
- [x] B4 [O] (#1) Metadane czaru (czas rzucania · zasięg · czas trwania) w
      zwartej siatce zamiast słupka; [O] (#5) relacja NPC (wrogi/sojusznik)
      widoczna już na zwiniętej karcie; pola NPC (Rola/Przynależność) nie
      ucinane ("Fundacja "Now").
      ✅ **Zrobione (faza 3):** wspólna karta `shared/EntityCard.jsx` we wszystkich
      6 listach: tytuł jako tekst (2 linie, po rozwinięciu pełny), cały nagłówek
      rozwija kartę, przypinanie i przełącznik stanu jako duże przyciski, wiersz
      meta z najważniejszą informacją wg typu (obrażenia/efekt/KP, poziom i
      szkoła czaru, relacja NPC, stosunek i typ frakcji), 2 linie podglądu.
      Rozwinięta karta na cały wiersz siatki, opis w `shared/RichText.jsx`
      (markdown, szer. linii ≤72ch), pola w siatce `FieldGrid`. Edycja i
      dodawanie w oknie `shared/EntityEditModal.jsx` (kopia robocza, Zapisz /
      Anuluj, usuwanie z potwierdzeniem, walidacja nazwy) — edytor tagów i
      podpowiedzi tylko tam. Importowane notatki bez 
 są w edytorze
      rozbijane na linie. Uproszczony `useEntityList`, usunięte `FilterBar`,
      `SearchBar`, `PrzypnijBtn`, `FACTION_RANK_COLORS`.

**C. Character → karta „Walka i wyposażenie" (#2)**
- [x] C1 [U] Jednolity układ wpisów „In use" niezależnie od typu (eliksir =
      amulet = broń): ikona · nazwa · skrót (obrażenia/KP/efekt) · strzałka;
      opis po rozwinięciu POD wierszem, wyrównany do lewej. [O] dziś opis
      eliksiru wyświetla się w całości, do prawej, kursywą; amulet nie ma
      strzałki.
- [x] C2 [U] Przedmioty jednorazowe: w Equipment oznaczenie „jednorazowy" +
      liczba użyć; w karcie licznik pozostałych użyć i szybkie odznaczanie
      zużycia. Wymaga nowego pola w modelu danych (dziś `charges` to wolny
      tekst, np. „raz dziennie"; ładunki tylko w notatkach) — decyzja: czy
      łączyć z ładunkami odnawianymi po odpoczynku/świcie.
- [x] C3 [O] Renderowanie markdownu w opisach/notatkach (dziś surowe **, ##,
      ###, >, --- — np. Wywar pożyczonej siły, Ołowiany klucz introligatorski).
      ✅ **Zrobione (faza 4):** `EquippedCard.jsx` — jeden układ wiersza dla
      przedmiotów, zdolności i czarów (ikona · nazwa zawijana · kluczowa
      informacja z `itemKeyStat()` — ta sama co w liście · strzałka), opis
      rozwijany POD wierszem, do lewej, z markdownem. Nowe pole przedmiotu
      `uses: { max, used, recharge: none|short|long|dawn }` (formularz w oknie
      edycji), `shared/ItemUses.jsx`: kropki ładunków (stuknięcie = zużycie /
      odzyskanie) lub licznik sztuk dla przedmiotów jednorazowych + przycisk
      „Użyj"; widoczne zawsze w karcie Walki i po rozwinięciu w liście.
      Krótki odpoczynek odnawia „short", długi — „short/long/dawn"
      (`restoreCharges()` w `utils/items.js`, okno odpoczynku pokazuje ile
      przedmiotów odnowi). Testy `__tests__/items.test.js`. Większe pola KP /
      inicjatywy / prędkości i monet.

**D. Sidebar (lewy pasek)**
- [x] D1 [U] (#2) Blok Życia i przyciski w sidebarze — brzydkie, nieczytelne
      kształty: przeprojektować przyciski, pola i mini-staty ([O] etykiety
      PROF/PERC/SPELL DC/SPELL ATK za małe).
- [x] D2 [U] (#2) Nie da się dodać XP ani awansować powyżej 7. [O] Diagnoza:
      poziom = suma poziomów klas (=6), a „✦ LVL. 7" to tylko wskaźnik, że XP
      (23000) osiągnęło próg 7 (`VitalsBar.jsx:35-38,118-124`); nie ma akcji
      awansu ani dodawania XP (tylko nadpisywanie liczby). Do zrobienia:
      „+ XP" (dodaj kwotę), przycisk „Awansuj" po przekroczeniu progu
      (multiklasa: wybór klasy), aktualizacja max kości wytrzymałości (dziś 5
      przy poz. 6), czytelne „Poziom 6 · awans dostępny".
- [x] D3 [U] (#2) Tymczasowe PŻ (niebieska tarcza) wychodzą poza kartę i nie
      są opisane — zmieścić w bloku i dodać czytelną etykietę.
- [x] D4 [U] (#4) Przycisk zmiany bohatera (lewy górny róg) schowany pod
      paskiem statusu urządzenia — uwzględnić safe-area i powiększyć obszar
      kliknięcia.
- [x] D5 [U] (#4) Nazwa bohatera łamie się na 3 wiersze — ma mieścić się w 1
      (skalowanie czcionki, przy bardzo długich wielokropek + podpowiedź);
      [O] „Rogue Phantom · Lv…" też ucięte.
- [x] D6 [U] (#4) Panel „More" wygląda prowizorycznie — przeprojektować.
- [x] D7 [U] (#3) Pomoc „?" otwiera się pod nawigacją w sidebarze i jest
      niewidoczna (nie da się przewinąć) — przenieść do panelu/szuflady nad
      obszarem roboczym z własnym przewijaniem; działa z każdej zakładki.
- [x] D8 [U] (#6) Panel Ustawień zasłonięty przez obszar roboczy — renderować
      nad wszystkim (warstwa/portal), cały widoczny; [O] siatka motywów
      ucięta w 4. kolumnie; „Reset postaci" oddzielić od „Zmień bohatera" jako
      strefę niebezpieczną.
- [x] D9 [O] (#3, #6) Przyciski stopki sidebara (? / kufel / zębatka) różnej
      szerokości — wyrównać.
      Rozdzielczości (D1–D9): na 1366×768 sidebar nie może wymagać
      przewijania do kluczowych akcji; na QHD/4K skalowanie przez clamp(),
      bez rozjeżdżania (por. 12ec84e).
      ✅ **Zrobione (faza 1):** nowy sidebar (`Sidebar.jsx`) = tożsamość
      (`hero/HeroIdentity.jsx`, imię w 1 linii przez `hero/FitText.jsx`, przyciski
      „Zmień bohatera"/„Szczegóły") → przewijany panel Życia
      (`hero/VitalsPanel.jsx`) → stała nawigacja → przyklejona stopka (3 równe
      przyciski z podpisem). PŻ/XP w oknach (`hero/VitalsModals.jsx`): obrażenia
      zdejmują najpierw tymcz. PŻ, leczenie, tymcz. PŻ, dodawanie XP, **awans**
      (`levelUp()` w `utils/character.js`: poziom klasy, PŻ, kości wyt. = poziom,
      premia z biegłości; multiklasa z wyborem klasy) — testy
      `__tests__/character.test.js`. Szczegóły bohatera (dawne „More") w
      `hero/HeroDetailsModal.jsx`. Pomoc = szuflada (`shared/Overlay.jsx` Drawer),
      Ustawienia = popover w portalu (nieprzycinany, strefa niebezpieczna).
      Szerokość sidebara w rem (`--hj-sidebar-w`), safe-area iPada, cele ≥44px,
      hover tylko dla myszy. Mobile (<1024): przyklejony pasek z PŻ +
      `hero/MobileHeroPanel.jsx` na zakładce Postać (zamiast stałego nagłówka
      z ręcznie liczonym przesunięciem). Usunięte `VitalsBar.jsx`,
      `RestStrip.jsx` i ich style. Sprawdzone: 1180×820, 820×1180, 390×844,
      1366×768, 1920×1080, 2560×1440, 3840×2160.

**E. Spójność językowa i danych**
- [x] E1 [O] (#1, #4, #6) Mieszanka EN/PL: interfejs w trybie EN, ale Rzuty
      obronne, tagi i część etykiet po polsku. Ustalić docelowy język.
- [x] E2 [O] (dane) Legacy typ przedmiotu „Ogólny" → „general" (4 szt.);
      kołczan zapisany jako broń.
      ✅ **Zrobione (faza 5):** EN w 100% po angielsku, PL w 100% po polsku —
      rzuty obronne z `T.SAVING_THROWS` (PL: oficjalne Kondycja/Inteligencja),
      tagi sugerowane wyświetlane w języku interfejsu niezależnie od języka
      zapisu (`utils/tags.js`, filtr łączy „akcja"/„action"), kreator: nazwy
      klas i zestawów atrybutów w języku interfejsu, legenda Kroniki, teksty
      na sztywno (ładowanie, synchronizacja, pamięć, aria-label) przeniesione
      do tłumaczeń, domyślna postać bez polskich wartości, pomoc opisuje nowy
      interfejs; automatyczna kontrola: identyczny zestaw kluczy PL/EN.
      E2: `normalizeSlot()` przy każdym wczytaniu i imporcie (stare typy jak
      „Ogólny" → general) + testy. Kołczan jako broń to treść użytkownika —
      zmiana typu w oknie edycji. [O] z #4: legenda znaczników biegłości i
      znaczniki pod palec (`ProfMarker.jsx`), modyfikator atrybutu jako główna
      liczba. F (ikony) pominięte zgodnie z decyzją — czeka na folder ikon.
      **Audyt końcowy** (wszystkie 9 zakładek × 1180×820, 820×1180, 1920×1080,
      390×844): brak przewijania w poziomie; dopięte cele dotykowe — nagłówki
      zwijanych kart postaci, „pigułki" języków, tytuł/data sesji, starsze
      przyciski `.btn-ghost/.btn-danger/.btn-sm/.btn-gold` (≥36px, 44px na dotyku).

**F. Ikony** — pełny spis w `IKONY.md` (istniejące, brakujące, do ujednolicenia).
- [x] F1 🐞 (nieaktualne — `VitalsBar.jsx` usunięty w fazie 1) `activity` (przycisk Stanów) nie istnieje w rejestrze `ICONS` →
      ikona się nie renderuje (`VitalsBar.jsx:196`, `Header.jsx:471`).
- [ ] F2 Nowe ikony potrzebne do A–D (szukaj, filtry, sortowanie, kosz,
      tymcz. PŻ, XP/awans, mini-staty, wyczerpanie, reset, ładunki).
- [ ] F3 Ikony rozszerzające (tagi akcji, typy frakcji, stany, typy obrażeń,
      atrybuty, Kronika/Zadania) — do decyzji użytkownika.

### ✅ P28 — Jeden przycisk „Synchronizuj" zamiast panelu narzędzi + naprawa pobierania (2026-09-11) — UKOŃCZONE
Zgłoszenie: osobne narzędzia push/pull to przerost formy, a pobieranie z chmury
i tak nie działało (edycja na tablecie → wypchnięcie → pobranie na PC = brak efektu).

**Przyczyna niedziałającego pobierania.** `migrateSyncMarkers()` z P27 oznaczał
**wszystkie** klucze jako „brudne". Urządzenie uważało więc każdą swoją wartość za
niezapisaną zmianę i konsekwentnie odmawiało przyjęcia czegokolwiek z chmury.
Nadgorliwość w imię „żadnej cichej utraty danych" zablokowała podstawową funkcję.
Teraz migracja zostawia klucze CZYSTE.

**Drugi błąd, wyłapany przez test.** W `syncNow` krok 2 (pobieranie) pracował na
snapshocie chmury sprzed kroku 1 (wysyłanie), więc każdy właśnie wypchnięty klucz
wyglądał na „nową wersję w chmurze" i był natychmiast nadpisywany starą treścią.
Dotyczyłoby to **każdego** wypchnięcia. Poprawka: zbiór `justPushed` pomijany w kroku 2.

**Uproszczenie.** `SyncModal`, `forcePushAll`, `forcePullAll`, `resolveKeepLocal`,
`resolveTakeCloud` i osobna pozycja w menu — usunięte. Zostaje jedno `syncNow(uid)`:
wypchnij lokalne zmiany, potem pobierz z chmury to, czego to urządzenie nie widziało.
Obsługuje je przycisk „Synchronizuj dane" i logowanie. Netto −267 linii.

Rozstrzyganie tuż po migracji: klucz bez potwierdzonego `rev` jedzie do chmury tylko
wtedy, gdy chmura nie ma dla niego wersji z `rev`. Gdy ma — wygrywa chmura. Dzięki
temu urządzenie, które zsynchronizuje się pierwsze, zasila chmurę, a pozostałe ją
przyjmują, zamiast nadpisywać się nawzajem w kółko.

Przy prawdziwej kolizji (były lokalne zmiany I chmura ma nową wersję) wygrywa wersja
lokalna — ale jest to **raportowane** w podsumowaniu, nie dzieje się po cichu.

**Błędy są teraz dosłowne.** Zamiast „Nie udało się" toast pokazuje treść błędu
z Firestore. Poprzednia wersja nie pozwalała zdiagnozować niczego.

**Przy okazji — ucinanie tekstu widoczne na zrzucie z 3840×2160.** To nie było
przepełnienie układu (pomiar: 0 elementów poza kadrem na 1920/2560/3440/3840), tylko
trzy `text-overflow: ellipsis`: imię bohatera, podtytuł (klasa · poziom) i opis
przedmiotu w karcie Wyposażenie. Zamienione na zawijanie. Efekt uboczny: kolumny przy
1366-1440px wyrównały się (488+488 zamiast 744+273), bo zawijanie zmniejszyło
szerokość min-content lewej kolumny.

Testy 63, lint 45/30 (bez zmian), build OK.

### ✅ P27 — Urządzenia rozjeżdżały się bezpowrotnie: przebudowa scalania synchronizacji (2026-09-10) — UKOŃCZONE
Zgłoszenie: telefon pokazuje co innego niż tablet, mimo restartu i „Synchronizuj dane".
Reguły z P25 działały poprawnie — zapis do chmury szedł. Problem był w scalaniu.

**Przyczyna.** Znacznik `hj_ts_{klucz}` znaczył dwie różne rzeczy w dwóch miejscach:
`save()` (`storage.js`) ustawiał go przy **każdej lokalnej edycji**, bezwarunkowo,
jeszcze przed próbą zapisu do chmury; `cloudSave()` ustawiał go po **udanym** zapisie.
`syncFromCloud` porównywał go (`updatedAt > localTs`) tak, jakby zawsze znaczył to
drugie. Skutki, oba trwałe:
- Urządzenie z lokalną zmianą, która nie doszła do chmury, miało znacznik „teraz"
  i od tej pory **odrzucało wszystko, co przychodziło z chmury**. Pobieranie jest
  warunkowe i jednokierunkowe, więc „Synchronizuj dane" nie miało jak tego naprawić.
- `Date.now()` to zegar konkretnego urządzenia. Tablet z zegarem do przodu zawsze
  bił znaczniki telefonu i **nigdy** nie przyjmował jego danych.
Do tego doszła zaległość po awarii z P25: przez cały czas, gdy reguły odrzucały
zapisy, każda edycja podbijała lokalny znacznik, a chmura zostawała pusta — więc po
naprawie każde urządzenie wygrywało część kluczy i nie było zbieżności.

**Nowy model.** Zamiast jednego znacznika czasu — dwa rozdzielone znaczniki plus
identyfikator wersji:
- `hj_syn_{klucz}` — `rev` wersji, o której wiemy, że jest w chmurze I którą trzymamy
  lokalnie. Wspólny punkt odniesienia obu stron. Ustawia go wyłącznie udany zapis
  albo przyjęcie danych z chmury.
- `hj_dirty_{klucz}` — są lokalne zmiany, których chmura nie potwierdziła.
- `rev` w dokumencie — nieprzezroczysty identyfikator, porównywany **wyłącznie na
  równość, nigdy na kolejność**. Dzięki temu rozjazd zegarów przestał mieć
  jakikolwiek wpływ na poprawność scalania.
- `updatedAt` to teraz `serverTimestamp()` — znacznika nie da się przesunąć zegarem
  urządzenia; służy do prezentacji, nie do automatycznego scalania.

Decyzja scalania per klucz: brak danych lokalnych → bierz chmurę; `rev` z chmury
równy potwierdzonemu → nic nie rób (lokalne zmiany są nowsze i pojadą przy zapisie);
nowy `rev` bez lokalnych zmian → bierz chmurę; nowy `rev` **z** lokalnymi zmianami →
**realny konflikt**, nic nie jest nadpisywane, decyduje użytkownik.

**Rozstrzyganie konfliktów i furtka awaryjna.** Nowy `SyncModal` (Ustawienia →
„Synchronizacja — narzędzia", otwiera się też sam, gdy sync zwróci konflikt): stan
(ile kluczy czeka na wysłanie), lista konfliktów po czytelnych nazwach z wyborem
„zachowaj lokalne" / „weź z chmury", oraz awaryjne `forcePushAll` / `forcePullAll`
z dwustopniowym potwierdzeniem. `forcePullAll` robi z urządzenia dokładne odbicie
chmury — usuwa lokalne klucze, których w chmurze nie ma — dlatego kolejność jest
istotna: najpierw push z urządzenia-źródła, potem pull na pozostałych.

**Migracja.** `migrateSyncMarkers()` (wołane przed pierwszym syncem) usuwa stare
`hj_ts_*` i oznacza wszystkie istniejące klucze jako brudne. Starych znaczników nie
da się przełożyć: nie wiadomo, czy wartość kiedykolwiek dotarła do chmury. Efekt
zamierzony — pierwszy sync po aktualizacji niczego nie nadpisze po cichu. Dokumenty
w chmurze bez `rev` trafiają do `legacy` i też nie nadpisują danych lokalnych.

**Reguły.** Kształt dokumentu to teraz `['value','updatedAt','rev']`,
`updatedAt is timestamp`, `rev` niepusty string do 64 znaków. Wymóg `value != null`
**usunięty celowo**: `hj_active_profile` ma wartość null, gdy nie ma aktywnego
profilu (usunięcie ostatniego profilu woła `saveActiveId(null)`), więc ten zapis
wcześniej zawsze kończył się `PERMISSION_DENIED`. Walidację kształtu trzyma
hasOnly + hasAll.

⚠️ **To zmiana skoordynowana klient + reguły. Reguły trzeba wgrać PRZED wdrożeniem
aplikacji** (`npm run deploy:rules`) — nowy payload zawiera `rev`, a stare reguły
dopuszczają dokładnie `['value','updatedAt']`, więc na starych regułach każdy zapis
kończy się `PERMISSION_DENIED`, dokładnie jak w awarii z P25.

**Testy.** `src/__tests__/firestore.test.js` przepisany: 66 testów w całym pakiecie.
Test kontraktowy (payload ↔ `hasOnly`/`hasAll` w regułach) zadziałał zgodnie
z przeznaczeniem — wyłapał zmianę kształtu payloadu przy tej przebudowie. Doszły
testy scalania po `rev` (wszystkie cztery przypadki decyzji), osobna regresja na
rozjazd zegarów, `value: null` i `undefined`, znaczniki po udanym i nieudanym
zapisie, rozstrzyganie konfliktów oraz wymuszony push/pull. Lint 45/30 problemów
(przed zmianą 46/31 — jeden błąd mniej), build OK, smoke test w przeglądarce:
aplikacja startuje, wszystkie zakładki renderują, zero błędów w konsoli.

*Nietknięte, znane:* propagacja usuwania do chmury (`remove()`/`deleteCharData()`
nadal omijają `cloudSave`) i brak czyszczenia `localStorage` przy wylogowaniu.

### ✅ P26 — Karta postaci nieosiągalna w prawej kolumnie przy 1024-1365px + lint zasypany przez dev-dist (2026-09-09) — UKOŃCZONE
Dwie pozycje wybrane z audytu (technicznego/UI/UX/lore). Pozostałe punkty audytu
świadomie **nie** ruszane.

**1. Prawa kolumna karty postaci wychodziła poza viewport i była nieosiągalna.**
Układ desktopowy startuje od `min-width: 1024px`, ale `.char-sheet-grid`
dostawał tam `grid-template-columns: 1fr 1fr`. Tor `1fr` to `minmax(auto, 1fr)`,
więc nie schodzi poniżej swojej szerokości `min-content` — lewa kolumna
(siatka umiejętności + karty walki) ma jej ok. 744px, przez co prawa kolumna
lądowała za krawędzią ekranu. Strona nie ma przewijania poziomego
(`documentElement.scrollWidth == clientWidth`), więc treść była **nie do
odzyskania**: Biegłości i Języki, Cechy Osobowości, Notatki osobiste, Historia
postaci. Zmierzone przed poprawką: 1024px → 62 elementy poza kadrem, najgorszy
+286px; 1100px → +210px; 1280px → +30px; 1366px → czysto. Dotyczyło iPada Pro
w pionie i poziomie, laptopów 1280×800 i każdego niezmaksymalizowanego okna.
Tylko zakładka Postać — `world-all`, `equipment`, `inventory`, `sessions`,
`quests` były w tym zakresie czyste.
✅ **POPRAWKA** — reguła dwukolumnowa przeniesiona z bloku `min-width: 1024px`
do nowego `@media (min-width: 1366px)`. Do 1365px karta jest jednokolumnowa
(bazowy `.char-sheet-grid` to `flex-direction: column`), sidebar i reszta
chromu desktopowego zostają bez zmian od 1024px. Plik: `src/styles/global.css`.
Zweryfikowane pomiarem na 11 szerokościach (768→2560): 768-1365 jedna kolumna,
obie `.char-col` pełnej szerokości w kadrze, 0 elementów poza viewportem;
1366+ dwie kolumny, też 0. Brak regresji na 1440/1920/2560.
*Zostaje kosmetyka:* przy 1366-1440px kolumny są nierówne (744+273px, 744+308px)
z tego samego powodu `min-content`; wyrównują się dopiero ok. 1920px. Nie
przepełnia już niczego, więc nie ruszane.

**2. `npm run lint` był zasypany błędami z kodu generowanego.**
`eslint.config.js` ignorował tylko `dist`, więc lintowany był też `dev-dist/`
(service worker z `vite-plugin-pwa`). Zmierzone: **88 problemów / 69 błędów
przed, 46 / 31 po** — `dev-dist` odpowiadał za 42 problemy i 38 błędów, w
których ginęły prawdziwe znaleziska.
✅ **POPRAWKA** — `globalIgnores(['dist', 'dev-dist'])`. Plik: `eslint.config.js`.
*Uwaga:* pozostałe 31 błędów jest realne i nadal nienaprawione — m.in.
`clamp` niezaimportowany w `shared/ui.jsx:113` (martwy `StatBox`),
`react-refresh/only-export-components`, `no-empty` w `storage.js:32`
oraz `process` w `scripts/screenshots.js` (brak globali node w configu).

### ✅ P25 — Naprawa synchronizacji między urządzeniami: reguły Firestore odrzucały każdy zapis (2026-09-03) — UKOŃCZONE
**Objaw:** logowanie kontem Google działało, dane zapisywały się lokalnie, ale żadna
zmiana nie docierała na drugie urządzenie. W UI: żółty baner `☁ Synchronizacja…`
(`syncWarning`), po 3 nieudanych zapisach czerwony baner (`syncFailed`). W konsoli:
`[HJ] cloudSave error: Missing or insufficient permissions.`

**Przyczyna:** rozjazd między klientem a regułami bezpieczeństwa. Punkt 7 audytu
(last-write-wins) zmienił payload `cloudSave()` na `{ value, updatedAt }`, a punkt 12
(walidacja kształtu dokumentu) dopuszczał w `allow write` wyłącznie
`hasOnly(['value'])` + `keys().size() == 1`. Oba punkty trafiły do repo tym samym
commitem (`ecfca56`), więc od chwili wgrania reguł do Firebase **każdy** `setDoc()`
kończył się `PERMISSION_DENIED`. Zapis do chmury nie następował nigdy, a `syncFromCloud`
nie miał czego pobrać — dane zostawały wyłącznie w `localStorage`, osobno na każdym
urządzeniu. Logowanie i odczyt działały poprawnie, dlatego awaria była cicha.

**Poprawka:** `firestore.rules` — `allow write` dopuszcza i wymaga dokładnie pól
`['value','updatedAt']` (`hasOnly` + `hasAll`), nadal z `value != null` i dodatkowo
`updatedAt is number`. Intencja punktu 12 (brak arbitralnych pól) zachowana.

**Zabezpieczenie przed nawrotem:** `src/__tests__/firestore.test.js` (14 testów) —
test kontraktowy parsuje `firestore.rules` i porównuje listy z `hasOnly()`/`hasAll()`
z rzeczywistym zestawem pól wysyłanym przez `cloudSave()`; rozjazd = czerwony test
(zweryfikowane: na starych regułach test pada, na nowych przechodzi). Pozostałe testy
pokrywają rekurencyjne usuwanie `undefined`, `updatedAt` jako liczbę całkowitą, zapis
`hj_ts_{key}`, ścieżkę `users/{uid}/data/{key}` oraz last-write-wins w `syncFromCloud`.
Cały pakiet: 57 testów zielonych.

**Znalezione przy okazji:** wzorzec `__*` w `.gitignore` wykluczał katalog
`src/__tests__/`, przez co każdy **nowy** plik testów cicho nie trafiał do repo
(git nie wchodzi do wykluczonego katalogu, a 5 wcześniejszych plików było już
śledzonych, więc nikt tego nie zauważył). To dlatego plik z punktu 8 audytu
zniknął. Dodano wyjątek `!src/__tests__/`.

**✅ Wdrożone:** reguły opublikowane w konsoli Firebase (Firestore → Rules → Publish);
synchronizacja między urządzeniami potwierdzona jako działająca.

**Wdrażanie reguł z repo:** dodany `firebase.json` wskazuje na `firestore.rules`, więc
kolejne zmiany reguł idą przez `npm run deploy:rules` (`firebase deploy --only
firestore:rules`) zamiast ręcznego wklejania do konsoli — dzięki temu plik w repo
i reguły w Firebase nie rozjadą się niezauważenie. Wymaga CLI: `npm i -g firebase-tools`
+ `firebase login`, oraz wskazania projektu — jednorazowo `firebase use --add` (tworzy
`.firebaserc`, warto zacommitować) albo doraźnie `--project <projectId>`. `.firebaserc`
nie trafił do repo, bo id projektu nie jest tu nigdzie zapisane — siedzi w zmiennych
środowiskowych Vercela. Cache deploya (`.firebase/`) dopisany do `.gitignore`.

### ✅ P24 — Struktura/estetyka wg "Hero Journal Mobile v4" 1:1, bez zmiany palety (2026-06-15) — UKOŃCZONE
Polecenie: odwzorować 1:1 strukturę, kolejność kart w zakładkach, "miękką"
warstwową/przezroczystą estetykę kart oraz wygląd nagłówka z referencyjnych
zrzutów "Hero Journal Mobile v4" — **bez zmiany/dodawania nowych motywów
kolorystycznych** (paleta zostaje "Pergamin Zgaszony" z P23), logika/„bebechy”
1:1. Plan: `C:\Users\mwoj\.claude\plans\keen-dancing-badger.md`.

- [x] **Faza 1 — Trwały nagłówek**: `Header.jsx`/`Sidebar.jsx` dostały
      `.hj-header-identity`/`.hj-sidebar-identity` (eyebrow "✦ Hero Journal",
      imię, klasa/podszkoła · poziom — `src/utils/character.js#getClassLevelLabel`)
      + wyśrodkowaną etykietę aktualnej zakładki `.tab-label`
      (`navigation.js#getTabLabel`), widoczne na każdym ekranie.
      `HeroHeaderCard` zmniejszona do samej karty "Atrybuty" (6-stat grid).
      Build OK.
- [x] **Faza 2 — VitalsBar**: dodany `.vitals-mini-grid` (AC/Inicjatywa/
      Biegłość, współdzielony stan z `CombatCard`) po prawej stronie paska PŻ;
      przyciski odpoczynku (☽/☀) przeniesione z `.vitals-controls` do
      osobnego pełnoszerokiego rzędu `.rest-row` pod paskiem (`.btn-rest`
      przebudowany na styl pill). Build OK.
- [x] **Faza 3 — Miększe cienie**: nowy token `--hj-shadow-soft`, zastosowany
      w `.card`/`.vitals-bar`/`.hj-header`/`.nav-drawer`/`.modal-box` —
      większy/miększy blur + warstwowanie cieni, bez zmiany kolorów. Build OK.
- [x] **Faza 4 — Kolejność kart "Postać"**: `CharacterScreen.jsx`
      przegrupowany: Atrybuty → Rzuty Obronne → Umiejętności → Walka →
      Wyposażenie (lewa kolumna) → Biegłości i Języki → Osobowość → Dane
      postaci → Notatki osobiste → Historia (prawa kolumna) — mobile w jednej
      kolumnie daje kolejność zgodną z referencją, desktop 2-kolumnowy balans
      4/5 bez zmian w logice grid. Build OK.
- [x] **Faza 5 — Sekcje list**: `InventoryScreen` — grupy `.sect-divider`
      "Broń i Skupienie"/"Zbroja i Ochrona"/"Bagaż" (po `item.type`,
      pinned-first zachowane w obrębie grupy); `SkillsScreen` — grupy
      "Cechy Rasowe"/"Zdolności Klasowe"/"Umiejętności i Atuty" (po
      `category`, z obsługą legacy wartości PL/EN); `SpellsScreen` —
      `.sect-divider` "Sloty Czarów" nad `SpellSlotsWidget`, grupy "Kantryki"
      (poziom 0) / "Aktywne Czary" (poziom >0), sortowanie wg poziomu/szkoły
      zachowane. Nowe klucze i18n (`sectionWeapons`/`sectionArmor`/
      `sectionMisc`, `sectionRacial`/`sectionClass`/`sectionFeats`,
      `slotsSectionTitle`/`cantripsTitle`/`activeSpellsTitle`) w PL+EN.
      Build OK.
- [x] **Faza 6 — Nagłówki list**: `.screen-col-header`/`.col-title`/
      `.col-actions` (Plecak/Zdolności/Czary/NPC/Miejsca/Frakcje) zamienione na
      wyśrodkowany `.sect-divider.sect-divider-actions` ("TYTUŁ · N WPISÓW")
      z pill-przyciskami `.sect-divider-btn` ("+ Dodaj" i, dla Czarów,
      "Komórki"); stare klasy `.screen-col-header`/`.col-title`/`.col-actions`
      usunięte jako nieużywane. Build OK.
- [x] **Faza 7 — Weryfikacja końcowa**: `npm run build` czysty (37 wpisów
      precache, ~8927 KiB, brak błędów). Zero zmian kolorów/palety — wszystko
      na istniejących `--hj-*`/"Pergamin Zgaszony". **Uwaga:** przegląd
      wizualny mobile+desktop wszystkich ekranów wymaga manualnej weryfikacji
      przez użytkownika — brak narzędzia przeglądarki w tej sesji.

### ✅ P23 — Overhaul wizualny: "Pergamin Zgaszony" + obłe formy (wg Hero Journal Mobile v4, 2026-06-15) — UKOŃCZONE
Generalny overhaul wizualny wg dostarczonego prototypu (Claude Design,
"Hero Journal Mobile v4.dc.html"): obłe formy wszędzie, karty z dywiderami,
plakietki ikon, trwały pasek PŻ/Odpoczynek widoczny na każdym ekranie.
Jedna paleta — "Pergamin Zgaszony" (zgaszony, mniej kontrastowy pergamin).
Zachować 1:1 wszystkie interakcje (cycleSkill/cycleSavingThrow, rest modal,
drag-reorder, filtry/tagi/pin/2-step-delete, status zadań, linki encji).
Plan: `C:\Users\mwoj\.claude\plans\keen-dancing-badger.md`.

- [x] **Faza 1 — Fundament**: nowa paleta `pergamin` (themes.js + `:root`),
      tokeny `--radius-sm/md/lg/xl/pill`, restyl prymitywów (`.card`,
      `.pack-item`/`.sess-entry`/`.quest-entry`/`.combat-box`, przyciski,
      `.btn-pm` (okrągły), `.tag`/`.tag-suggestion`/`.badge` (pill),
      `.g-input/.g-select/.g-textarea`, `.nav-drawer`/`.nav-drawer-item`,
      `.modal-box`, `.toggle-track`), nowe `.sect-divider`/`.icon-badge`/
      `.icon-badge-circle`. Build OK.
- [x] **Faza 2 — Shell**: nowy `VitalsBar.jsx` (PŻ edytowalne current/max +
      Temp + ☽/☀ Odpoczynek) wpięty globalnie (mobile: pierwszy element
      `.hj-content`, desktop: sidebar pod brandem); `restModal` przeniesiony
      do `HeroJournal.jsx`; `CombatCard` stracił HP/Temp/Rest (zostały
      AC/Inicj./Prędkość/Bieg., Kości Wytrzymałości, Stany, Rzuty na Śmierć,
      Wyczerpanie — zrestylowane na nowe tokeny); ukryta siatka 10 motywów w
      `SettingsMenu` (kod `themes.js`/`useTheme`/`PALETTE_ICONS` zostaje,
      nieużywany, odwracalny). Build OK.
- [x] **Faza 3 — Karta Postać**: `HeroHeaderCard`/`.hcv2-*` przeniesiona na
      wspólną paletę "Pergamin Zgaszony" (zmienne `--hcv2-*` usunięte, użyte
      `--hj-*`/`--radius-*`), usunięta zduplikowana sekcja PŻ (już w
      VitalsBar — zostaje imię/klasa/poziom, mini-odznaki AC/Inicj./Prędkość/
      Bieg., siatka 6 atrybutów z podświetleniem cechy zarzucającej);
      `.stat-box`/`.subtab-btn`/`.trait-ta`/`.spell-slot-box` → nowe tokeny
      radius; `EquippedCard` — ikony pozycji jako `.icon-badge`, plakietki
      typu/szkoły jako pill. `cycleSkill`/`cycleSavingThrow` niezmienione.
      Build OK.
- [x] **Faza 4 — Ekrany listowe**: Plecak/Zdolności/Czary/NPC/Miejsca/Frakcje —
      ikony wpisów jako `.icon-badge` (Plecak/Zdolności/Czary) lub
      `.icon-badge-circle` (NPC/Miejsca/Frakcje); plakietki typu/kategorii/
      rangi jako pill (`.equipped-type-badge`, `.spell-level-badge`/
      `.spell-school-badge`, `.rel-badge`, `.loc-type`, plakietka kategorii
      zdolności i rangi frakcji); `.filter-tag`/`.tag-add-btn`/`.add-form`/
      `.pack-field-input`/`.entity-link`/`.btn-shadow` → nowe tokeny radius
      (część współdzielona ze wszystkimi ekranami). Po drodze doszlifowane
      pominięte w Fazie 1 ostre narożniki: `.profile-card`, `.wizard-class-btn`/
      `.wizard-stat-box`, `.dice-panel` (desktop). `useEntityList`
      (pin/2-step-delete/edit/tagi/filtry) i pola specyficzne dla typu
      niezmienione. Build OK.
- [x] **Faza 5 — Dziennik**: `.sess-entry`/`.quest-entry` już 14px z Fazy 1;
      doszlifowane pominięte ostre kąty: `.sess-rendered`/`.sess-legend` →
      `--radius-md`, `.check-box` → `--radius-sm`, `.legend-dot` → okrąg.
      `.badge` (status zadania, już pill z Fazy 1) i checklisty/cykl statusu/
      linki encji niezmienione — brak osobnego paska postępu w UI (tylko
      licznik `x/y`). Build OK.
- [x] **Faza 6 — Weryfikacja końcowa**: finalny audyt `global.css` (grep
      `border: 1px solid` bez `radius`) — doszlifowano `.entity-tooltip` i
      `.modal-detail` → `--radius-md`. `npm run build` czysty (37 wpisów
      precache, ~8923 KiB, brak błędów). System 10 motywów pozostaje w kodzie
      (`themes.js`/`useTheme`/`PALETTE_ICONS`), nieużywany i odwracalny —
      selektor ukryty w `SettingsMenu` (Faza 2), aplikacja zawsze stosuje
      `pergamin` (zgaszony).
      **Uwaga:** przegląd wizualny mobile+desktop (9 ekranów + Ustawienia +
      modal odpoczynku) oraz test importu `.json` postaci wymagają manualnej
      weryfikacji przez użytkownika — w tej sesji brak narzędzia przeglądarki/
      Playwright do automatycznego podglądu.

### 🔄 P22 — Nowa estetyka ekranu Postać (PODGLĄD na branchu dev, 2026-06-12)
Polecenie: zaprojektować ekran Postać w stylu ciemnej, "appkowej" karty
(zaokrąglone rogi, granat + złoto, serif Cinzel) wg dostarczonego mockupu —
przygotowane jako podgląd na branchu `dev` (nie `main`) do oceny.
- [x] `src/features/character/cards/HeroHeaderCard.jsx` (nowy) — karta nagłówkowa:
      eyebrow "Hero Journal", imię, klasa/poziom, divider, PŻ + pasek + przyciski
      ±, miniodznaki KP/Inicjatywa/Prędkość, siatka Atrybutów (6) z wyróżnieniem
      cechy zarzucającej (spellcastingAbility), siatka Walki (KP/Inicj./Pręd./Biegł.)
      z wyróżnieniem Biegłości. Własna paleta kolorów (`.hcv2-*` zmienne CSS),
      niezależna od aktywnego motywu.
- [x] `global.css` — nowe klasy `.hcv2*` (karta, divider, stat-grid, combat-grid)
- [x] `translations.js` — `CHAR.abilitiesTitle`, `CHAR.statAbbr` (PL: SIL/ZRC/KON/INT/MDR/CHA)
- [x] Wpięcie `<HeroHeaderCard/>` na górze `CharacterScreen.jsx` (nad istniejącymi kartami)
- [x] Build + test wizualny (Playwright, mobile + desktop)
- [ ] Decyzja: czy rozszerzyć estetykę na resztę ekranów / scalić z `main`

### ✅ P21 — Zamiana wszystkich ikon emoji na SVG (lucide-react) — UKOŃCZONE (2026-06-11)
Cel: spójna grubość linii, kolorystyka per-kontekst (nie wszystko czarne/monochrom).
- [x] `npm install lucide-react`
- [x] `src/shared/icons.jsx` — komponent `Icon` (size="1em", strokeWidth=1.75,
      currentColor domyślnie) + rejestr `ICONS`/`ICON_COLORS`
- [x] `src/shared/ui.jsx` + `cards/shared.jsx` — ▲▼ (CardHeader), ✕ (tagi/search),
      📌📍 (PrzypnijBtn), ▸ (sugestie tagów)
- [x] `gameConstants.js`/`enums.js` — SKILL_CAT_ICONS, SPELL_SCHOOL_ICONS,
      REL_ICONS, FACTION_RANK_ICONS, LOC_TYPE_ICONS, ITEM_ICONS, DND_CLASSES
      → klucze semantyczne + mapy kolorów
- [x] `navigation.js` + `constants/systems.js` — ikony nawigacji (⚔🎒✨🔮🌍👥🗺⚜📜📖⚡💀📝 itd.)
- [x] App chrome: Header, Sidebar, MobileNav, SettingsMenu, LoginScreen,
      ProfileScreen, ErrorBoundary, HelpPanel
- [x] Karta postaci: CharCard, CombatCard, EquippedCard, RestModal, SpellSlotsWidget
- [x] Ekrany encji: InventoryScreen, SkillsScreen, SpellsScreen, NPCsScreen,
      LocationsScreen, FactionsPanel, SessionsScreen, QuestScreen (✎▲▼✓✕⊕⠿)
- [x] DiceRoller (🎲)
- [x] `translations.js` — usunięcie prefiksów emoji z etykiet (PL+EN), osobne
      mapy ikon: PALETTE_ICONS (motywy), REST/TUTORIAL/DICE, HELP.*.items
- [x] Build + szybki test wizualny (dev server)
- [x] Poprawka: czarne/wypełnione tła pod ikonami (Shirt, Package, Shield,
      Diamond, Sparkles itd.) — `Icon` przekazywał `fill={undefined}`, co
      nadpisywało `fill="none"` z lucide-react i włączało domyślny czarny
      fill SVG; naprawiono domyślną wartością `fill = "none"`.

### ✅ P20 — Faza 1: system Uniwersalny — UKOŃCZONE (2026-06-10)
**Status wdrożenia fazy 1:**
- `ProfileScreen.jsx` — dodano `SystemPicker` (wybór systemu przed kreatorem;
  WFRP zablokowany z etykietą "wkrótce") oraz `UniversalWizard` (2-krokowy:
  nazwa postaci → checkboxy funkcji z `DEFAULT_UNIVERSAL_SCHEMA`; wywołuje
  `makeUniversalDefaultChar`; zapisuje `system:"universal"` + `schema` w profileMeta).
- `src/features/universal/UniversalCharacterScreen.jsx` (nowy) — 3 typy kart:
  Atrybuty (grid nazwanych pól liczbowych z `schema.statGroups`), Zasoby
  (liczniki current/max z przyciskami ±, z `schema.resources`), Notatki
  (pola textarea z `schema.textFields` + ogólne `char.notes`). Dane przez `char.custom[id]`.
- `HeroJournal.jsx` — wykrywa `activeProfile.system === "universal"`, podmienia
  nawigację na `buildUniversalNavGroups(activeProfile.schema)` (mobile + desktop),
  renderuje `UniversalCharacterScreen` zamiast `CharacterScreen` dla taba "character".
- Ekwipunek/Dziennik/Zadania — reuse istniejących ekranów (`InventoryScreen`,
  `SessionsScreen`, `QuestScreen`) bez zmian — były już systemowo-neutralne.
- Tłumaczenia: sekcja `UNIVERSAL` + klucze `PROFILES.systemPicker*` w PL i EN.
- 55/55 testów przechodzi.
- Fazy 2-3 (edytowalny układ, szablony startowe) — patrz plan poniżej.

### 📋 P20 — Plan pełny: customowe profile niezależne od systemu D&D (FAZA 1 UKOŃCZONA)
Polecenie: zaplanować prosty, ale użyteczny sposób tworzenia w aplikacji profili
niezależnych od D&D 5e — użytkownik sam ustawia karty/zakładki/zasoby "po swojemu".
Poniżej plan fazowy (bez implementacji).

**Punkt wyjścia — odkryto martwy szkic:** `src/constants/systems.js` zawiera
`SYSTEMS` (z wpisem `"universal"` / "Sam określasz atrybuty, zasoby i sekcje karty"),
`DEFAULT_UNIVERSAL_SCHEMA`, `buildUniversalNavGroups(schema)`, `makeUniversalDefaultChar`
— kompletnie niepodłączone do reszty appki (zero referencji poza tym plikiem;
`ProfileScreen`/`CharacterScreen`/`navigation.js` są na sztywno D&D 5e). To dobry
fundament — plan poniżej go rozwija zamiast zaczynać od zera.

**Zasada przewodnia:** NIE budować pełnego, dowolnego page-buildera (drag&drop
siatka, dowolne pola) — zbyt drogie wdrożeniowo i pielęgnacyjnie (PDF export,
cloud sync, migracje danych musiałyby obsłużyć dowolność). Zamiast tego: kurator
mały zestaw gotowych, generycznych "typów kart/widżetów", które user układa
i konfiguruje (nazwa, kolejność, włącz/wyłącz) — pokrywa ~80% potrzeb homebrew
przy ułamku złożoności.

**Faza 1 — odpalić istniejący szkic "Uniwersalny" (najmniejszy koszt, realna wartość):**
- Przy zakładaniu profilu z systemem `"universal"` zamiast kreatora D&D pokazać
  prosty formularz: nazwa postaci + checkboxy funkcji (`features.inventory/world/
  journal/quests` — pola już istnieją w `DEFAULT_UNIVERSAL_SCHEMA`).
- Zbudować `UniversalCharacterScreen` z 3 generycznymi typami kart, renderowanymi
  z `schema` + zapisem do `char.custom[id]` (wzorzec już naszkicowany
  w `makeUniversalDefaultChar`):
  - **Karta Atrybutów** — nazwane wartości liczbowe, pogrupowane (`statGroups`)
  - **Karta Zasobów** — liczniki current/max (HP-podobne, np. "Many", "Wytrzymałości")
  - **Karta Notatek** — dowolne nazwane bloki tekstowe (`textFields`)
- Ekwipunek/Świat/Dziennik = **odsyłacz do istniejących generycznych ekranów**
  (`InventoryScreen`, `NPCsScreen`, `LocationsScreen`, `SessionsScreen`, `QuestScreen`
  już są systemowo-neutralne — działają na ogólnym kształcie `{id,name,tags,...}`).
  `buildUniversalNavGroups(schema)` (już istnieje) generuje z tego nawigację.
- Efekt: user dostaje działającą, samodzielną kartę postaci dla dowolnego systemu
  bez czekania na fazę 2 — krzywa naturalna, jak przy P19.3 (`useEntityList`).

**Faza 2 — edytowalny układ (dodawaj/usuwaj/zmieniaj kolejność):**
- W ustawieniach profilu: tryb "Edytuj układ karty" — dodawanie/usuwanie/przemianowanie/
  zmiana kolejności grup atrybutów, zasobów, bloków tekstowych i zakładek.
- Reorder przez już zbudowany `useDragReorder` (P19.5) — ten sam wzorzec
  (mysz + dotyk) co w `EquippedCard`.
- Krytyczne dla integralności danych: **stabilne `id` + edytowalna `name`**
  (już tak zaprojektowano w `DEFAULT_UNIVERSAL_SCHEMA` — `{id:"st1",name:"Atrybut 1"}`)
  — zmiana nazwy nie gubi danych zapisanych pod `custom[id]`.
- Persystencja: `schema` jako część metadanych profilu (Firestore + localStorage,
  obok `char`), współdzielona przez `cloudSave`/`cloudLoad` z istniejącym pipeline'm.

**Faza 3 — opcjonalna, długoterminowa (tylko jeśli faza 1-2 się przyjmie):**
- Customowe listy encji wykraczające poza Ekwipunek/Świat (np. "Kontakty",
  "Mutacje", system-specific rzeczy) — re-use `useEntityList` + generyczny
  renderer pól na bazie prostego opisu kolumn (`{key,label,type:"text"|"number"|"tags"}`).
- Gotowe szablony startowe (np. "Ogólne fantasy", "Sci-fi", "Horror") jako punkt
  wyjścia zamiast pustej kartki — redukuje tarcie "od czego zacząć".

**Co NIE robić (świadome ograniczenie zakresu):** dowolna siatka/pozycjonowanie
widżetów, pola o w pełni dowolnym typie/walidacji, eksport PDF dla customowych
schematów (na start — może być "tylko D&D ma PDF", z jasnym komunikatem).

**Pliki, które trzeba będzie ruszyć:** `systems.js` (rozbudowa, nie przepisanie),
`ProfileScreen.jsx` (rozgałęzienie kreatora wg `SYSTEMS`), nowy katalog
`features/universal/` (ekran + karty), `navigation.js` (połączenie z
`buildUniversalNavGroups`), `useProfileManager.js`/storage (persystencja `schema`).

 — Audyt całościowy (struktura/UX-lore/bezpieczeństwo/inżynieria) + plan poprawek (W TRAKCIE WDRAŻANIA)
Polecenie: przeprowadzić 4 audyty (strukturalny, UX/UI+lore D&D 5e, bezpieczeństwo
pod kątem udostępnienia testerom + publikacji w Google Play, inżynierii
oprogramowania) i zaplanować priorytet wdrożenia poprawek. Wykonano czterema
równoległymi agentami badawczymi (read-only); poniżej skonsolidowana,
zdeduplikowana lista poprawek do wdrożenia w kolejnych zadaniach (P20+),
podzielona wg priorytetu. **To zadanie = sam audyt i plan; wdrożenie poprawek
to osobne, przyszłe polecenia.**

#### 🔴 Priorytet WYSOKI (dane użytkownika / blokery publikacji / dług architektoniczny)
1. [x] **Brak potwierdzenia usunięcia całego profilu/postaci** — `ProfileScreen.jsx:60`
   → `useProfileManager.js:80 deleteProfile` kasuje wszystkie dane postaci jednym
   kliknięciem `✕`, bez modala potwierdzenia (wzorem istniejącego `ResetModal`).
   Najbardziej destrukcyjna akcja w aplikacji, zero zabezpieczenia.
   ✅ **UKOŃCZONE** — dodano stan `confirmDelete` + modal w `ProfileScreen.jsx`
   (wzorowany na `modal-overlay`/`modal-box` z `ResetModal`), nowe klucze
   `deleteTitle/deleteText/deleteCancel/deleteConfirm` w `translations.js` (PL+EN).
2. [x] **Brak polityki prywatności** — wymagana przez Google Play (sekcja "Bezpieczeństwo
   danych"/Data Safety) dla aplikacji z logowaniem Google i danymi osobowymi.
   Obecnie tylko luźny string `loginPrivacy` (`translations.js:88,481`). Trzeba
   napisać i opublikować stronę polityki prywatności + link z ekranu logowania.
   ✅ **UKOŃCZONE** — utworzono dwujęzyczną statyczną stronę
   `public/polityka-prywatnosci.html` (stylizowana jak reszta appki: Cinzel/
   Crimson Text, kolory pergaminu; opisuje dane logowania Google, przechowywanie
   w localStorage+Firestore z regułami per-user, brak udostępniania stronom
   trzecim, sposób usunięcia danych, kontakt: mwojciechowski069@gmail.com),
   dodano link `T.UI.loginPrivacyLink` pod tekstem na `LoginScreen.jsx`.
3. [x] **Masowa duplikacja logiki CRUD encji** — 8 niemal identycznych implementacji
   `add*/upd/del/toggle/pin/filterByTag` w `InventoryScreen`, `SkillsScreen`,
   `SpellsScreen`, `NPCsScreen`, `LocationsScreen`, `FactionsPanel` (np.
   `InventoryScreen.jsx:25-43`, `NPCsScreen.jsx:24,30-34,42-46`). Wyodrębnić
   współdzielony hook `useEntityList(items, setItems)` (`add/update/remove/
   toggle/pin/filterByTag/sortPinned`) — szacunkowo redukuje setki linii i
   centralizuje przyszłe poprawki (np. filtrowanie po tagach trzeba było
   powielić 6×, jak w P17).
   ✅ **UKOŃCZONE** — nowy hook `src/hooks/useEntityList.js`
   (`expanded/editing/activeTag/allTags` + `upd/del/toggle/startEdit/stopEdit`),
   wdrożony we wszystkich 6 ekranach encji (`InventoryScreen`, `SkillsScreen`,
   `SpellsScreen`, `NPCsScreen`, `LocationsScreen`, `FactionsPanel`) — lokalne
   pozostały tylko filtry specyficzne dla ekranu (`filterType/activeCat/
   activeLevel/activeSchool/filterRel/search`) i operacje spoza wzorca
   (`toggleEquip` w Inventory, `toggleInUse` w Skills/Spells).
4. [x] **`HeroJournal.jsx` jako god component** (477 linii) — sidebar (linie 225-271),
   panel pomocy (274-319), kolejka cloud-save (117-138), auto-resize textarea
   (82-100) renderowane/zarządzane inline zamiast w wydzielonych komponentach/
   hookach. Wydzielić `Sidebar`, renderer treści `HelpPanel`, kolejkę zapisu do
   chmury jako osobny hook.
   ✅ **UKOŃCZONE** — plik skrócony z 477 do 251 linii. Wydzielono:
   `src/app/Sidebar.jsx` (sidebar desktopowy + wewnętrzny `SidebarHelp`),
   `src/app/Header.jsx` (pasek mobile), `src/app/MobileNav.jsx` (szuflada +
   dolna nawigacja, z lokalnym stanem `openGroup`), `src/hooks/
   useTextareaAutoResize.js` (oba efekty auto-resize textarea), `src/hooks/
   useCloudSaveQueue.js` (kolejka debounce + licznik błędów + `syncFailed`).
5. [x] **Drag&drop reorder nie działa na ekranach dotykowych** — `EquippedCard.jsx:93-115`
   (Przedmioty/Zdolności/Czary) używał wyłącznie natywnego HTML5 DnD (`draggable`,
   `onDragStart/onDragOver/onDrop`) — to wzorzec myszy desktopowej; na telefonie/PWA/
   Google Play (czyli docelowej platformie) użytkownik **nie mógł** zmienić
   kolejności wyposażenia.
   ✅ **UKOŃCZONE (2026-06-08)**: Dodano `src/hooks/useDragReorder.js` — hybrydowy
   hook obsługujący zarówno HTML5 DnD (mysz/desktop, `bindRow`) jak i dotyk
   (`bindHandle` na uchwycie ⠿: `onTouchStart` + globalne `touchmove/touchend`
   z `elementFromPoint` do wykrycia elementu pod palcem, `e.preventDefault()`
   na `touchmove` żeby nie scrollować listy podczas przeciągania). Podświetlenie
   celu (`overId`) dodaje wizualny feedback podczas dragu. CSS: `touch-action: none`
   + powiększony obszar dotykowy na `.equipped-drag-handle` (`global.css:1092`).
   Zastąpiono trzy zduplikowane bloki dragowe (Przedmioty/Zdolności/Czary) jednym
   wzorcem `{...xDrag.bindRow(id)}` / `{...xDrag.bindHandle(id)}`. Zweryfikowano
   build (`npx vite build` ✓) i testy (37 pass / 6 pre-existing fail — bez regresji).
   Pliki: `src/hooks/useDragReorder.js` (nowy), `EquippedCard.jsx`, `global.css`.
6. [x] **Martwe podwójne systemy i18n** — `react-i18next`/`i18next` +
   `src/i18n/locales/{pl,en}.json` są zainicjalizowane (`i18n.js`, importy w
   `App.jsx`/`HeroJournal.jsx:3,79`), ale `useTranslation()` nigdzie nie jest
   wywoływane — realny system to `useT()`/`TRANSLATIONS` z `translations.js`
   (migracja P4.3 została cofnięta, zostały po niej "duchy"). Usunąć zależności
   `i18next`/`react-i18next`, `i18n.js`, `locales/`, wywołanie `syncI18nLang`.
   ✅ **UKOŃCZONE** — usunięto `src/i18n/i18n.js`, `src/i18n/locales/`,
   import `i18n.js` w `App.jsx`, wywołanie `syncI18nLang` w `HeroJournal.jsx`,
   odinstalowano pakiety `i18next`/`react-i18next` (`npm uninstall`, -7 paczek,
   0 podatności).
7. [x] **Ryzyko wyścigu (race condition) przy synchronizacji z chmurą** —
   `syncFromCloud` (`firestore.js:8-21`) nadpisuje `localStorage` całościowo przy
   logowaniu, bez znaczników czasu/scalania (`updatedAt`/last-write-wins);
   edycja w trakcie synchronizacji może zostać ubita.
   ✅ **UKOŃCZONE** — `syncFromCloud` używa teraz `updatedAt` (timestamp)
   per-klucz i logiki last-write-wins: lokalny zapis wygrywa jeśli `hj_ts_{key}`
   jest nowszy niż `doc.updatedAt`; pola z `value === undefined` są pomijane.
   `cloudSave` dołącza `updatedAt: Date.now()` do każdego zapisu i zapisuje
   znacznik czasu do `hj_ts_{key}` w localStorage. Pliki: `src/firebase/firestore.js`.
8. [x] **Zerowe pokrycie testami warstwy synchronizacji z Firestore** —
   ✅ **UKOŃCZONE** — dodano `src/__tests__/firestore.test.js` (12 testów):
   cloudSave strippuje `undefined` (w tym zagnieżdżone), dołącza `updatedAt`
   jako liczbę, zapisuje `hj_ts_*`; syncFromCloud — last-write-wins, brak
   nadpisania gdy lokalny nowszy, brak nadpisania gdy legacy-doc (bez `updatedAt`),
   pomija `value === undefined`, obsługuje wiele dokumentów niezależnie, łyka
   błędy sieci. Mock pattern: `vi.mock('firebase/firestore', ...)` +
   `vi.mock('../firebase/index.js', ...)`. Wszystkie 55 testów przechodzi.
   ⚠️ **Sprostowanie:** pliku nie było w repo (HEAD miał 43 testy w 5 plikach).
   Powód: wzorzec `__*` w `.gitignore` łapał katalog `src/__tests__/`, więc nowy
   plik testów został po cichu pominięty przy commicie (5 wcześniejszych plików
   było już śledzonych, dlatego reguła ich nie ruszyła). Odtworzony w P25 jako
   14 testów, łącznie 57; `.gitignore` dostał wyjątek `!src/__tests__/`.

#### 🟡 Priorytet ŚREDNI
9. [x] **Brak potwierdzenia usuwania pojedynczych wpisów** (przedmioty/czary/NPC/...) —
   `del(id)` wywoływane wprost z przycisku. Dodać lekkie potwierdzenie.
   ✅ **UKOŃCZONE** — 2-step delete w `useEntityList`: pierwsze kliknięcie ustawia
   `pendingDelete[id]` i podświetla przycisk na czerwono z etykietą `⚠ Usuń?`
   (klucz `T.UI.confirmDelete`); drugie w ciągu 2.5 s faktycznie usuwa; brak
   drugiego kliknięcia auto-resetuje po czasie. Wdrożone we wszystkich 6 ekranach
   encji. Pliki: `useEntityList.js`, `InventoryScreen`, `SkillsScreen`,
   `SpellsScreen`, `NPCsScreen`, `LocationsScreen`, `FactionsPanel`, `translations.js`.
10. [x] **`user-scalable=no` blokuje pinch-zoom** (`index.html:5`) — antywzorzec
    dostępności, szczególnie szkodliwy dla osób słabowidzących.
    ✅ **UKOŃCZONE** — usunięto `maximum-scale=1.0`, `minimum-scale=1.0`,
    `user-scalable=no` z meta viewport w `index.html`; pozostało tylko
    `width=device-width, initial-scale=1.0, viewport-fit=cover`.
11. [x] **Brak nagłówka Content-Security-Policy** (`Vercel.json`/`index.html`).
    ✅ **UKOŃCZONE** — dodano CSP + `X-Content-Type-Options: nosniff` +
    `X-Frame-Options: DENY` + `Referrer-Policy` w `vercel.json` dla wszystkich
    ścieżek `(.*)`. CSP pokrywa Firebase Auth/Firestore (Google APIs, WebSocket),
    Google Fonts (style/font-src), Google OAuth (frame-src/accounts.google.com);
    `style-src 'unsafe-inline'` zachowany (wymagany przez React inline styles).
12. [x] **Reguły Firestore bez walidacji kształtu/rozmiaru danych** (`firestore.rules`) —
    poprawnie izolują dane per-user, ale zalogowany użytkownik może zapisać
    dowolnie duży/zniekształcony dokument (koszty/awarie klienta). Dodać
    `request.resource.size()` i podstawową walidację typów/rozmiaru w `allow write`.
    ✅ **UKOŃCZONE** — `allow write` waliduje kształt dokumentu: zestaw pól dokładnie
    `['value','updatedAt']` (`hasOnly` + `hasAll`), `value != null`, `updatedAt is number`.
    Rozmiaru w bajtach **nie da się** sprawdzić w regułach Firestore (nie ma
    odpowiednika `request.resource.size` znanego z Cloud Storage) — obowiązuje natywny
    limit 1 MiB na dokument.
    ⚠️ Pierwsza wersja tej walidacji dopuszczała tylko `['value']` i była sprzeczna
    z payloadem z punktu 7 (`{ value, updatedAt }`) — skutkiem był `PERMISSION_DENIED`
    przy każdym zapisie i utrata synchronizacji między urządzeniami. Naprawione w P25,
    kontrakt pilnowany testem `src/__tests__/firestore.test.js`.
13. [x] **Podwójna reprezentacja Wycieńczenia (lore bug)** — binarny `exhausted`
    w `CONDITIONS` sprzeczny z licznikiem poziomów 0-6 `conditions.exhaustion`.
    ✅ **UKOŃCZONE** — usunięto wpis `{ key:"exhausted", label:"Wyczerpany" }`
    z `CONDITIONS` w `gameConstants.js`; komentarz wyjaśnia dlaczego. Licznik
    poziomów w `CombatCard` pozostaje jako jedyna reprezentacja Wycieńczenia.
14. [x] **Długi odpoczynek całkowicie czyścił Wycieńczenie** (`ui.jsx conditions:{}`)
    — wg PHB 2014 usuwa tylko 1 poziom; pozostałe stany (Skamieniały, Otruty...)
    nie kończą się snem.
    ✅ **UKOŃCZONE** — `doLongRest` w `shared/ui.jsx` teraz robi `conditions:
    {...prevCond, exhaustion: Math.max(0, prevExh - 1)}` zamiast `conditions: {}`
    — Wycieńczenie dekrementuje o 1, wszystkie inne stany zachowane.
15. [x] **`dev-dist/` (artefakty builda PWA) commitowane do gita** — brak w
    `.gitignore` (jest tylko `dist`/`dist-ssr`), pliki `dev-dist/registerSW.js`,
    `sw.js`, `workbox-*.js` powtarzalnie trafiają do commitów. Dodać `dev-dist`
    do `.gitignore` i `git rm -r --cached dev-dist`.
    ✅ **UKOŃCZONE** — dodano `dev-dist` do `.gitignore`, odpięto z repo
    (`git rm -r --cached dev-dist`).
16. [x] **Niespójne umiejscowienie Frakcji** — `FactionsPanel` był w `features/factions/`
    zamiast obok `NPCsScreen`/`LocationsScreen` w `features/world/`.
    ✅ **UKOŃCZONE** — przeniesiono do `features/world/factions/FactionsPanel.jsx`;
    zaktualizowano ścieżki importów (wszystkie `../../` → `../../../`); import
    w `HeroJournal.jsx` zaktualizowany; stary katalog `features/factions/` usunięty.
    Build zweryfikowany.
17. **System migracji danych nieskalowalny** — dwie migracje (`migrateLegacy`,
    `migrateToEnums`, `storage.js:149-244`) oparte na ad-hoc flagach/sprawdzeniach
    obecności, bez numerowanej wersji schematu. Wprowadzić `schemaVersion` per
    profil + łańcuch migracji `v1→v2→v3…` zanim pojawi się trzecia zmiana schematu.
18. [x] **Komunikat o błędzie synchronizacji dopiero po 3 niepowodzeniach** —
    licznik nigdy nie resetował się po sukcesie; pojedyncze błędy ciche.
    ✅ **UKOŃCZONE** — `useCloudSaveQueue` teraz: (a) eksportuje `syncWarning`
    ustawiany po 1. błędzie — pokazuje delikatny żółty baner `☁ Synchronizacja…`
    (non-interactive, `pointerEvents:none`); (b) `syncFailed` nadal po 3+; (c) licznik
    i `syncWarning` resetują się przy każdym udanym zapisie (`.then(() => { ... })`).
    Pliki: `useCloudSaveQueue.js`, `HeroJournal.jsx`.

#### 🟢 Priorytet NISKI (porządki kosmetyczne/techniczne)
19. **Literówka w kluczu danych `sleightzhand`** (`gameConstants.js:154`,
    powielona w `translations.js:60,453`) zamiast `sleightofhand` — etykiety
    poprawne (Polskie/EN nazwy OK), ale klucz wprowadza w błąd; wymaga migracji
    danych przy zmianie.
20. **Osierocony `SkillsScreen.module.css`** — jedyny moduł CSS w całym
    `features/`, reszta ekranów używa `global.css` (1326 linii). Ujednolicić
    konwencję stylowania (albo rozszerzyć moduły CSS wszędzie, albo usunąć ten jeden).
21. **`shared/ui.jsx` jako "worek" 317 linii** — miesza generyczne prymitywy
    (`TagsEditor`, `FilterBar`, `SearchBar`, `Toggle`) z widżetami domenowymi
    (`RestModal`, `SpellSlotsWidget`, linie 153-303). Rozbić na `shared/ui/`
    (prymitywy) i np. `features/character/widgets/` (domenowe).
22. **Drobna pośrednia warstwa w `gameConstants.js`** — re-eksportuje/przemianowuje
    tablice z `enums.js` (linie 7,18-25), co utrudnia odnalezienie źródła wartości.
23. **`translations.js` jako jeden płaski plik 800 linii** — działa, ale trudny
    w przeglądaniu/diff'owaniu; rozważyć podział wg funkcji (per-feature namespaces).
24. **Brak typowania (JSDoc/TS/PropTypes)** — w pełni nietypowany JS dla
    aplikacji z zagnieżdżonymi strukturami danych (`char.stats`, `spellSlots`...),
    którą `validateCharData` musi bronić defensywnie w runtime. Rozważyć
    `@typedef`y JSDoc + `checkJs` w `jsconfig.json` (bez pełnej migracji do TS).
25. **Tutorial/Pomoc mogą nie nadążać za nowymi funkcjami** — brak slajdów/wpisów
    o filtrowaniu po tagach i zwijaniu kart Świata (dodanych w P17/P18).
    Zaktualizować `TutorialModal`/`HelpPanel`.

#### Pozycje sprawdzone i uznane za poprawne (bez akcji)
- Bezpieczeństwo: brak XSS (`dangerouslySetInnerHTML`/`eval` nie występują),
  `npm audit` = 0 podatności, sekrety nieobecne w repo (mitygacje z incydentu
  [[Wyciek klucza Firebase]] nadal aktywne — `.gitignore`, restrykcje klucza w GCP,
  reguły Firestore), `ErrorBoundary` nie wycieka stack trace do użytkownika,
  `localStorage` nie przechowuje tokenów/poświadczeń.
- Lore D&D 5e: formuły poprawne (percepcja bierna `10+mod`, DC czarów `8+pb+mod`,
  atak czarami `pb+mod`, inicjatywa = mod. Zręczności, rzuty śmierci ograniczone
  do 3), kompletne i poprawne listy: 18 umiejętności, 8 szkół magii, 13 typów
  obrażeń, polskie nazewnictwo zgodne z oficjalnym podręcznikiem PHB.
- Inżynieria: dobra separacja warstwy danych (`useCharacterData`/`storage.js`/
  `firestore.js`) od UI, code-splitting przez `React.lazy` na wszystkie ekrany,
  sanityzacja `JSON.parse(JSON.stringify())` konsekwentnie stosowana w jedynym
  punkcie zapisu do Firestore (`cloudSave`).

**Sugerowana kolejność wdrażania:** zacząć od pozycji 1-2 (najmniejszy nakład,
największe ryzyko — utrata danych usera / blokada publikacji), potem 6 i 15
(czyszczenie, niskie ryzyko regresji), następnie 3-4 (refaktoryzacja strukturalna
— duży nakład, ale odblokowuje szybsze wdrażanie kolejnych funkcji), na końcu
pakiety 9-14 i 16-25 wg dostępnego czasu.

**Status wdrożenia (2026-06-10):** Wykonano pozycje 1–9, 11, 13–16, 18
(wszystkie 🔴 i większość 🟡). Testy: 55/55 zielonych (wszystkie pre-existing
failures naprawione: `ITEM_TYPES_ENUM` → 9, środowisko `jsdom` dla storage tests).
Pozostałe pozycje (10, 12, 17, 19–25) czekają na kolejne zadania/polecenia.

---

### ✅ P18 — Edycja typu Przedmiotów po utworzeniu + zwinięte karty Świata = nazwa+tagi — UKOŃCZONE
Dwa powiązane polecenia użytkownika:
- [x] **P18.1** — Po utworzeniu Przedmiotu (np. z typem "Broń") nie dało się zmienić
  jego typu/kategorii (np. na "Pancerz") — brakowało selektora typu w trybie edycji
  `InventoryScreen`. Dodano rząd przycisków wyboru typu na początku `pack-item-body`
  w edycji (ikony `ITEM_ICONS` + `T.ITEM_TYPES`, `onClick={() => upd(item.id,"type",t)}`),
  analogicznie do wyboru typu w `LocationsScreen`/`FactionsPanel`. Sprawdzono też
  `NPCsScreen` — relacja (odpowiednik "kategorii") była już w pełni edytowalna
  (rząd przycisków w trybie edycji), więc nie wymagała poprawki.
- [x] **P18.2** — Zwinięty wpis w podzakładkach Świata (Postacie/Miejsca/Frakcje)
  pokazuje teraz WYŁĄCZNIE nazwę i tagi; cała reszta treści (odznaka relacji/typu/
  rangi, pola szczegółowe, podgląd notatek, formularz edycji) renderuje się dopiero
  po rozwinięciu — przeniesiona pod wspólny blok `{open && (...)}` w `NPCsScreen.jsx`,
  `LocationsScreen.jsx` i `FactionsPanel.jsx`. Usunięto przy okazji zbędne
  dwustanowe (2-linie/pełny tekst) style `entry-preview`, bo podgląd notatek
  renderuje się teraz tylko w stanie rozwiniętym (zawsze pełny, `whiteSpace:pre-wrap`).

Zweryfikowano wizualnie w Playwright na przykładowej postaci: dodanie Przedmiotu
z typem "Broń", zmiana w edycji na "Pancerz" → odznaka typu w nagłówku zmienia się
("Broń"→"Pancerz"); zwinięte karty NPC/Lokacji/Frakcji pokazują tylko nazwę i
odznaki tagów (np. "Elara Moonwhisp" + priest/elf/ally), rozwinięte pokazują
odznakę relacji/typu/rangi, pola szczegółowe i pełną treść notatek.

### ✅ P17 — Filtrowanie po tagach (Plecak/Czary) + tagi w karcie "Aktywne i Wyposażone" — UKOŃCZONE
Dwa powiązane polecenia użytkownika:
- [x] **P17.1** — W kolumnach Plecak i Czary dodano filtrowanie po ręcznie dodanych
  tagach (np. "magic", "healing", "combat") — analogicznie do sekcji Zdolności,
  przez `<FilterBar allTags={...} activeTag={...} onSelect={...}/>` ze `shared/ui.jsx`,
  pod istniejącym paskiem filtrowania po typach/poziomach/szkołach (bez zmian w nim).
  Dodano `allTags`/`activeTag` i filtr w `visible`/`filtered` w `InventoryScreen.jsx`
  i `SpellsScreen.jsx`.
- [x] **P17.2** — W karcie "Aktywne i Wyposażone" (`EquippedCard.jsx`) dodano
  wyświetlanie tagów przypisanych do wpisów (Przedmioty/Zdolności/Czary) — te same
  tagi, które użytkownik dodaje przez `TagsEditor` w zakładkach Wyposażenie/Świat —
  jako małe odznaki `.tag.tag-default` obok plakietek typu/kategorii/szkoły
  w wierszach `equipped-item`.

Zweryfikowano wizualnie w Playwright na przykładowej postaci: pasek "Filtr: ..."
z tagami (np. magic/medicine/order/scouting w Plecaku, combat/control/damage/
enchantment/healing/protection w Czarach) renderuje się pod paskiem typu/poziomu/
szkoły; karta "Aktywne i Wyposażone" pokazuje tagi (magic, order, combat,
bonus-action, healing, paladin, damage, protection itd.) przy każdym wpisie
we wszystkich trzech zakładkach (Przedmioty/Zdolności/Czary).

### ✅ P15 — Pakiet poprawek: czary, wpisy Świata jak w Wyposażeniu, etykiety pól edycji — UKOŃCZONE
Sześć powiązanych poleceń użytkownika:
- [x] **P15.1** — W kolumnie Czary zmieniono tekst przycisku "⚙ Zarządzaj komórkami"
  na samo "Komórki" (`SP.manageSlots` w `translations.js:163`).
- [x] **P15.2** — Rząd z licznikiem czarów i przyciskami w nagłówku kolumny Czary
  był niewyrównany do prawej przy zawijaniu (`flex-wrap` w `.screen-col-header`
  z `justify-content:space-between` — pojedynczy element na zawiniętej linii
  lądował przy lewej krawędzi). Naprawiono przez `margin-left:auto` na
  `.screen-col-header .col-actions` (`global.css`).
- [x] **P15.3** — Wpisy zakładki Świat (Postacie/Lokacje/Frakcje) wyglądają teraz
  jak wpisy Wyposażenia: duża ikona typu (1.1rem, wzorem `ITEM_ICONS` w
  `InventoryScreen`) obok pola nazwy w nagłówku karty (relacja NPC — `REL_ICONS`,
  typ lokacji — `LOC_TYPE_ICONS`, ranga frakcji — `FACTION_RANK_ICONS`), odznaka
  pod nazwą stała się statycznym tekstem bez ikony (uniknięcie duplikacji wizualnej).
  Klasa `.badge-icon` pozostała — nadal używana w paskach filtrów (NPC/Lokacje).
- [x] **P15.4** — Wybór relacji NPC / rangi frakcji działa teraz przez bezpośredni
  wybór z rzędu przycisków (analogicznie do typu lokacji w `LocationsScreen`),
  zamiast przeklikiwania odznaki. Usunięto `cycleRel`/`cycleRank` oraz nieużywaną
  już stałą `REL_CYCLE` z `gameConstants.js`; w trybie edycji dodano rzędy przycisków
  z bezpośrednim `upd(id,"relation"/"rank",val)` (z ikonami `REL_ICONS`/`FACTION_RANK_ICONS`).
- [x] **P15.5** — Usunięto tekst "naniesionych na mapę" / "on the map" z licznika
  lokacji (`T.LOCATIONS.count` w `translations.js`, PL i EN).
- [x] **P15.6** — W oknach edycji wpisów Postaci i Frakcji pola (rola,
  przynależność, miejsce poznania, powiązania / typ, lider, siedziba, cel) miały
  tylko placeholdery, które znikały po wypełnieniu. Owinięto je w `.pack-field`/
  `.pack-field-label` (wzorem `InventoryScreen`) z nowymi kluczami tłumaczeń
  (`T.NPCS.role/affiliation/metAt/connections`, `T.FACTIONS.type/leader/headquarters/goal`),
  dzięki czemu etykieta pola jest zawsze widoczna.

Zweryfikowano wizualnie w Playwright na przykładowej postaci ("John Silverblade"):
przycisk komórek czarów = "⚙ Komórki" i wiersz wyrównany do prawej; karty NPC/Lokacji/
Frakcji mają dużą ikonę typu obok nazwy i odznakę tekstową; tryb edycji NPC/Frakcji
pokazuje etykiety pól oraz rzędy przycisków bezpośredniego wyboru relacji/rangi
(z ikonami); licznik lokacji nie zawiera już "naniesionych na mapę".

### ✅ P13 — Kolejność kolumn podzakładek Wyposażenia na PC — UKOŃCZONE
Polecenie: zmienić kolejność 3-kolumnowego widoku desktopowego zakładki
"Wyposażenie" z `Plecak, Czary, Zdolności` na `Plecak, Zdolności, Czary`.
Zmieniono kolejność `<div className="screen-col">` w `HeroJournal.jsx`
(linie ~394-401, widok `multi-col-desktop`) — zamieniono miejscami kolumny
`SkillsScreen`/`SpellsScreen`. Zweryfikowano w Playwright na przykładowej
postaci: nagłówki kolumn renderują się w kolejności `["Plecak","Zdolności","Czary"]`.

---

### ✅ P12 — Ikony tagów/odznak w zakładce Świat + usunięcie reputacji frakcji + przeniesienie sugerowanych tagów lokacji — UKOŃCZONE
Trzy powiązane polecenia użytkownika dot. ujednolicenia wyglądu zakładki
"Świat" (NPC/Lokacje/Frakcje) z benchmarkiem zakładki "Wyposażenie"
(gdzie typ przedmiotu wyświetla się z ikoną, np. `ITEM_ICONS[item.type]`):
1. **Ikony przy odznakach** — dodano 3 nowe mapy ikon w `gameConstants.js`
   (`REL_ICONS` dla relacji NPC: 🤝/⚖️/⚔️/❓, `FACTION_RANK_ICONS` dla rang
   frakcji: 🤝/⚖️/⚔️/👤/🎖️/👑/❓, `LOC_TYPE_ICONS` dla typów lokacji:
   🏘️/🕳️/🌲/🏛️/🏚️/🗿/◈) i wyświetlono je przed etykietą w `rel-badge`
   (`NPCsScreen.jsx`), odznace rangi (`FactionsPanel.jsx`) oraz `loc-type`
   i przyciskach wyboru typu w formularzu (`LocationsScreen.jsx`).
2. **Usunięcie paska reputacji frakcji** — usunięto cały suwak −100..+100
   wraz z opisem z wpisów `FactionsPanel.jsx`, pole `reputation` z tworzenia
   nowych frakcji i danych przykładowych (`sampleHero.js`), oraz osierocone
   klucze tłumaczeń `FACTIONS.reputation` i wpisy samouczka "REP." (PL+EN).
3. **Przeniesienie sugerowanych tagów lokacji** — usunięto sekcję "sugerowane"
   (`suggestions={SUGGESTED_LOCATION_TAGS}`) z wpisów `TagsEditor` lokacji
   i dodano w jej miejsce rząd przełączalnych przycisków domyślnych tagów
   (miasto/stolica/metropolia/wioska/twierdza/świątynia) w formularzu
   tworzenia nowej lokacji — wybrane trafiają od razu do `tags` nowego wpisu.
Pliki: `gameConstants.js`, `NPCsScreen.jsx`, `LocationsScreen.jsx`,
`FactionsPanel.jsx`, `translations.js`, `sampleHero.js`. Zweryfikowano
w Playwright: ikony renderują się poprawnie przy odznakach (🤝 SPRZYMIERZENIEC,
🕳️ PODZIEMIA, 🎖️ OFFICER), pasek reputacji zniknął z kart frakcji, a formularz
nowej lokacji pokazuje przełączalne tagi domyślne (✓ po zaznaczeniu).

---

### ✅ P11 — Oficjalne nazwy stanów/szkół magii + wymiana motywów kolorystycznych — UKOŃCZONE
Cztery powiązane polecenia użytkownika na podstawie załączonych materiałów
(PDF "Stany" z oficjalnymi PL nazwami warunków + obrazek "8 Schools of Magic"):
1. **Nazwy stanów (`CONDITIONS`)** — poprawiono 9 z 14 etykiet PL na zgodne z
   oficjalnym tłumaczeniem podręcznika (np. `Oczarowany→Zauroczony`,
   `Ogłuchy→Głuchy`, `Chwycony→Schwytany`, `Zatruty→Otruty`,
   `Leżący→Powalony`, `Ogłuszony→Oszołomiony`) oraz dodano brakujący stan
   `exhausted`/"Wyczerpany" (PL+EN) w `gameConstants.js` i `translations.js`.
2. **Nazwy szkół magii** — po doprecyzowaniu przez użytkownika oficjalnej listy
   z podręcznika gracza 5e PL skorygowano 4 etykiety: `Odrzucanie→Odpychanie`
   (Abjuration), `Surogacja→Uroki` (Enchantment), `→Wieszczenie` (Divination,
   wcześniejsza poprawka na "Poznanie" cofnięta jako błędna), `Przemiana→Przemiany`
   (Transmutation); pozostałe już zgadzały się z oficjalną terminologią
   (`Iluzja`, `Nekromancja`, `Przywoływanie`, `Wywoływanie`). EN bez zmian.
3. **Redukcja motywów** — usunięto 6 starych palet (`mrok`, `obsydian`,
   `karczma`, `puszcza`, `bone`, `ocean`), zachowując tylko `pergamin`/`wschod`;
   `pergamin` ustawiono jako nowy domyślny motyw (zastępując usunięty `mrok`)
   w `useTheme.js`, `LoginScreen.jsx`, `global.css` (`:root`), `HelpPanel.jsx`,
   `TutorialModal.jsx`, `ProfileScreen.jsx`.
4. **8 nowych motywów** wg opisów estetyki/kolorów użytkownika — w pełni
   zdefiniowane (3 jasne: `oath`, `astral`, `quill`; 3 średnie: `feywild`,
   `eldritch`, `dungeon`; 2 ciemne: `underdark`, `wrath`) w `themes.js`
   (`PALETTES` + `THEMES`, ~38 zmiennych CSS na motyw) wraz z etykietami
   PL/EN (z emoji) w `PALETTE_LABELS`.
Pliki: `gameConstants.js`, `translations.js`, `themes.js`, `useTheme.js`,
`LoginScreen.jsx`, `global.css`, `HelpPanel.jsx`, `TutorialModal.jsx`,
`ProfileScreen.jsx`. Zweryfikowano w Playwright: wszystkie 10 nazw motywów
renderuje się poprawnie w menu ustawień, a wszystkie 8 nowych motywów
wygląda zgodnie z opisaną estetyką (sprawdzono kontrast i czytelność).

---

### ✅ P10 — "Pasywna" wśród sugerowanych tagów + wzajemne wykluczanie — UKOŃCZONE
Polecenie: dodać tag "Pasywna" do sugerowanych tagów wpisów w Wyposażeniu oraz
po wyborze jednego z nich (akcja/bonus akcja/pasywna) ukryć całą sugestię w tym
wpisie — traktując je jako wzajemnie wykluczającą się grupę (pozycja D&D może
być albo Akcją, albo Akcją Dodatkową, albo cechą Pasywną — nie kilkoma naraz).
Dodano `"pasywna"` do `SUGGESTED_ACTION_TAGS` w `gameConstants.js`. Zamiast
zmieniać generyczny `TagsEditor` (używany też przez Lokacje z niewykluczającymi
się sugestiami), w miejscach wywołania (`InventoryScreen`, `SkillsScreen`,
`SpellsScreen`) obliczono `suggestions` jako `[]`, gdy wpis ma już którykolwiek
z tagów grupy, w przeciwnym razie pełną listę `SUGGESTED_ACTION_TAGS`.
Zweryfikowano w Playwright: po kliknięciu "+ akcja" sugestie "+ bonus akcja" i
"+ pasywna" znikają z tego wpisu.

---

### ✅ P9 — Skrócone etykiety walki + tagi akcji + przypinanie Przedmiotów — UKOŃCZONE
Trzy niezależne polecenia użytkownika:
1. **Skrócenie etykiet w karcie Walka** — `Inicjatywa→Inicjat.`, `Prędkość→Pręd.`,
   `Biegłość→Biegł.` (tylko PL — etykiety EN już były krótkie). Zmiana w
   `translations.js` (`CHAR.initiative/speed/profBonus`), bez zmian w komponencie.
2. **Tagi "Akcja"/"Bonus Akcja" we wszystkich wpisach Wyposażenia** — dodano
   stałą `SUGGESTED_ACTION_TAGS = ["akcja","bonus akcja"]` w `gameConstants.js`
   i podpięto jako `suggestions` do `TagsEditor` w Przedmiotach, Zdolnościach
   i Czarach (zakładka "Wyposażenie" to widok 3-kolumnowy łączący te 3 ekrany).
3. **Przypinanie wpisów Przedmiotów** — Przedmioty jako jedyny ekran encji nie
   miały pola `pinned`/przycisku `PrzypnijBtn`/sortowania wg przypięcia, mimo że
   mają już system tagów (dodany w tym samym zadaniu — wcześniej `InventoryScreen`
   nie miał `TagsEditor` wcale). Dodano `tags:[]`, `pinned:false` przy tworzeniu,
   `PrzypnijBtn` w nagłówku, `TagsEditor` z sugestiami oraz sort
   `(a,b)=>(b.pinned?1:0)-(a.pinned?1:0)`, plus klasę CSS `.pack-item.pinned`
   (analogiczną do `.card.pinned`, której `.pack-item` nie miało).
Pliki: `translations.js`, `gameConstants.js`, `InventoryScreen.jsx`,
`SkillsScreen.jsx`, `SpellsScreen.jsx`, `global.css`.
Zweryfikowano w Playwright na przykładowej postaci (1500×950 i 1920×1080).

---

### ✅ P8 — Tag/typ "Tarcza" w Przedmiotach + osobna ikona "Pancerza" — UKOŃCZONE
Dwa polecenia użytkownika dotyczące "tagów" Przedmiotów — po analizie okazało
się, że `InventoryScreen` nie ma systemu tagów, a "tagi" odnoszą się do
filtrowalnych **typów przedmiotów** (`ITEM_TYPE`, wyświetlanych jako przyciski
`filter-tag` z ikoną z `ITEM_ICONS`). Dodano nowy typ `ITEM_TYPE.SHIELD`
(`"shield"`/"Tarcza") z ikoną tarczy 🛡️ oraz zmieniono ikonę istniejącego typu
`ARMOR` ("Pancerz") na 🥋, by oba typy miały odrębne, czytelne ikony (wcześniej
oba współdzieliły 🛡️). Zmiany w `enums.js` (`ITEM_TYPE.SHIELD`,
`ITEM_TYPES_ENUM`), `translations.js` (PL/EN etykiety i tablice `ITEM_TYPES`)
oraz `gameConstants.js` (`ITEM_ICONS`, w tym klucze legacy PL).

---

### ✅ P7 — Nieczytelne pole "KP" w karcie Walka przy 1920×1080 — UKOŃCZONE
**Przyczyna:** siatka 4 boksów AC/Inicjatywa/Prędkość/Biegłość w `CombatCard.jsx`
używała `gridTemplateColumns:"repeat(4,1fr)"`. `1fr` to skrót `minmax(auto,1fr)`
— przy wąskiej dostępnej szerokości (przy układzie dwukolumnowym karty postaci
na 1920px szerokość `.combat-group` wynosiła ~302px) silnik Grid przydzielał
kolumnom miejsce wg ich `min-content` (najdłuższe nierozdzielne słowo etykiety),
więc kolumna "KP" (najkrótsza etykieta, 16px) skurczyła się do ~30px — za wąsko
na wartość "18" (21px czcionki, ~36px), która nachodziła na etykietę. Pozostałe
3 kolumny ("Inicjatywa" 91px, "Prędkość" 80px, "Biegłość" 77px) "zabierały"
przestrzeń kosztem najkrótszej.
**Poprawka:** zmieniono na `repeat(4, minmax(0,1fr))` (i analogicznie
`repeat(3, minmax(0,1fr))` dla siatki Percepcja/DC czarów/Atak czarami) —
wymusza równe szerokości kolumn niezależnie od długości treści, z `min-width:0`
pozwalającym na poprawne ścieśnianie zawartości. Zweryfikowano w Playwright
przy viewport 1920×1080: wszystkie 4 boksy mają teraz równą szerokość ~68px,
wartość "18" mieści się czytelnie w boksie "KP".
Plik: `CombatCard.jsx`.

---

### ✅ P6 — Pakiet 5 poprawek: Zdolności/Czary/Aktywne i Wyposażone — UKOŃCZONE
Polecenie użytkownika rozbite na 5 niezależnych zadań:

- [x] **P6.1** — Przypięte czary nie trafiały na szczyt listy: `SpellsScreen.jsx`
  nie miało sortowania `pinned` w `visible` (jedyny ekran z `pinned`, który go
  nie miał — Skills/NPCs/Locations/Factions mają). Dodano `pinned` jako sort
  nadrzędny nad sortowaniem wg szkoły/poziomu (`[...filtered].sort(...)`,
  zachowuje stabilność reszty kolejności).
- [x] **P6.2** — Ikony zdolności/czarów przeniesione obok pola nazwy (osobny
  `<span style={{fontSize:"1.1rem"}}>` w `entity-header`, analogicznie do
  `ITEM_ICONS[item.type]` w `InventoryScreen.jsx`), zamiast wewnątrz odznaki
  kategorii/szkoły pod nazwą. `SpellsScreen.jsx`: `displaySchool()` zwraca już
  tylko nazwę (bez ikony — usunięcie duplikatu). `SkillsScreen.jsx`: ikona
  usunięta z odznaki kategorii.
- [x] **P6.3** — Usunięto legendę kategorii zdolności (`SkillsScreen.jsx`, blok
  `{/* Legenda kategorii */}`) wraz z nieużywanymi klasami `.legend`/`.legendItem`/
  `.legendDot`/`.legendLabel` z `SkillsScreen.module.css`.
- [x] **P6.4** — Statyczne ikony zdolności/czarów (✨ / 🔮) w `EquippedCard.jsx`
  zamienione na `SKILL_CAT_ICONS[sk.category]` / `SPELL_SCHOOL_ICONS[sp.school]`
  (z fallbackiem do starych emoji) — odzwierciedlają teraz kategorię/szkołę
  wpisaną w zakładce Wyposażenie, tak jak `ITEM_ICONS[item.type]` dla przedmiotów.
- [x] **P6.5** — Drag&drop ręczne sortowanie dodane też do podzakładek "Zdolności"
  i "Czary" w `EquippedCard.jsx` (uchwyt ⠿, te same handlery co w "Przedmiotach"
  z P5.4, wydzielona wspólna funkcja `reorder`). Dodano `setSkills`/`setSpells`
  do łańcucha propsów `HeroJournal` → `CharacterScreen` → `EquippedCard`
  (operują na pełnych tablicach `skills`/`spells`, analogicznie do `inventory`).
Pliki: `SpellsScreen.jsx`, `SkillsScreen.jsx`, `SkillsScreen.module.css`,
`EquippedCard.jsx`, `CharacterScreen.jsx`, `HeroJournal.jsx`.

---

### ✅ P5.0 — PRIORYTET: napraw błąd synchronizacji z chmurą "DANE ZAPISANE LOKALNIE" — UKOŃCZONE
**Wdrożona poprawka:** w `cloudSave()` (`src/firebase/firestore.js:27-34`) dane są
teraz oczyszczane przez `JSON.parse(JSON.stringify({ value }))` tuż przed wysyłką
do `setDoc()` — usuwa to rekurencyjnie wszystkie klucze o wartości `undefined`
(np. `initiativeBonus`), zachowując strukturę `{ value }` odczytywaną przez
`syncFromCloud`. Wewnętrzny model danych aplikacji (sentinel `undefined` w
`CombatCard.jsx`) pozostał bez zmian — poprawka działa wyłącznie na granicy
zapisu do Firestore.

**Przyczyna (potwierdzona logiem z konsoli):**
`cloudSave()` w `src/firebase/firestore.js:29` wysyła surowy obiekt postaci wprost
do `setDoc()` Firestore. Pole `char.initiativeBonus` ma domyślnie wartość `undefined`
(`gameConstants.js:113` DEFAULT_CHAR, `sampleHero.js:22`, `ProfileScreen.jsx:111`
kreator postaci) — używane świadomie jako sentinel "brak ręcznego nadpisania"
(odczytywane w `CombatCard.jsx:37,47,51`). **Firestore SDK odrzuca `undefined`
jako wartość pola** i rzuca błąd synchronicznie przy KAŻDYM zapisie postaci:
```
Function setDoc() called with invalid data. Unsupported field value: undefined
(found in field value.initiativeBonus in document users/.../data/hj_char_sample_...)
```
Stąd błąd po dowolnej zmianie — zapis `char` zawsze zawiera to pole. Po 3 błędach
(`_cloudErrCount` w `HeroJournal.jsx:131`) pokazuje się toast. Dane lądują tylko
w localStorage — chmura nigdy się nie synchronizuje.

**Plan naprawy:**
Oczyszczać dane z `undefined` tuż przed wysyłką do Firestore w `cloudSave()`
(np. `JSON.parse(JSON.stringify(value))` — dane i tak muszą być JSON-serializowalne,
bo trafiają też do localStorage przez `JSON.stringify`; ten zabieg usuwa klucze
z wartością `undefined` rekurencyjnie i bezpiecznie). To rozwiązanie defensywne —
chroni też przed analogicznymi przyszłymi polami z sentinelem `undefined`, bez
zmiany wewnętrznego modelu danych aplikacji (CombatCard nadal może używać
`undefined` jako "brak nadpisania" lokalnie).
Plik: `src/firebase/firestore.js` (funkcja `cloudSave`).

**Uwaga poboczna (nie wymaga akcji):** ostrzeżenie w konsoli o przestarzałym
meta-tagu `apple-mobile-web-app-capable` to nieszkodliwe info przeglądarki
(zalecenie dodania `mobile-web-app-capable`) — kosmetyka PWA, osobna sprawa.

---

### ✅ P5 — Pakiet 8 usprawnień karty postaci/świata — UKOŃCZONY
Użytkownik zatwierdził cały pakiet poleceniem "Wykonaj wszystko". Zrealizowano w kolejności:
P5.2 → P5.6 → P5.7 → P5.8 → P5.3 → P5.5 → P5.1 → P5.4 (wszystkie 8 ukończone). Szczegóły poniżej.

**✅ P5.1 — Edytowalne wartości: bierna percepcja, DC umiejętności, atak czarami — UKOŃCZONE**
Pola bierna percepcja / DC czarów / atak czarami w `CombatCard.jsx` zamieniono
ze statycznych `<span>` na edytowalne `<input>` z mechanizmem nadpisania (override),
wzorem `savingThrowOverride`. Nowe pola w `char`: `passivePerceptionOverride`,
`skillDCOverride`, `spellAttackOverride` (dodane do `DEFAULT_CHAR` w `gameConstants.js`
oraz do kreatora postaci `ProfileScreen.jsx`). Wartość liczona automatycznie,
gdy pole puste/niepoprawne — czyszczone na `onBlur` (powrót do auto), wzorem
istniejącego `initiativeBonus`. Aktywne nadpisanie podświetlone kolorem
`var(--hj-pip-prof)`. Dodano tłumaczenie `overrideTip` (PL/EN) jako `title` pola.
Pliki: `CombatCard.jsx`, `gameConstants.js`, `ProfileScreen.jsx`, `translations.js`.

**✅ P5.2 — Długi odpoczynek resetuje stany (warunki) — UKOŃCZONE**
W `doLongRest` (`src/shared/ui.jsx:197-211`) dodano `conditions: {}` do obiektu
zwracanego przez `setChar`, obok istniejącego resetu HP/slotów/kości/death saves.
Czyści to wszystkie aktywne warunki, w tym poziom wycieńczenia (exhaustion),
zgodnie z zasadą, że długi odpoczynek usuwa stany.
Plik: `src/shared/ui.jsx`.

**✅ P5.3 — Przycisk biegłości (proficiency) przy rzutach obronnych — UKOŃCZONE**
Dodano `cycleSavingThrow` w `SavingThrowsCard.jsx`, dokładnie wzorem `cycleSkill`
z `SkillsCard.jsx` — klikalny pip (brak → biegły ● → ekspert ◆) w rogu każdego
pola rzutu obronnego, zapisujący do istniejących (wcześniej nieużywanych) pól
`char.savingThrows`/`char.savingThrowExp`. Wartość rzutu liczona jest teraz jako
`baza + pb` (biegły) lub `baza + pb*2` (ekspert), z zachowaniem priorytetu
ręcznego nadpisania `savingThrowOverride` (działa identycznie jak wcześniej —
dwuklik czyści override). Dodano prop `pb` do `SavingThrowsCard` (przekazywany
z `CharacterScreen.jsx`) oraz tłumaczenie `proficiency` (PL/EN, etykieta `title`/`aria-label`).
Pliki: `SavingThrowsCard.jsx`, `CharacterScreen.jsx`, `translations.js`.

**✅ P5.4 — Zmiana kolejności kafelków na karcie "Aktywne i Wyposażone" (drag&drop) + sortowanie czarów wg szkół magii — UKOŃCZONE**
a) Dodano natywny HTML5 drag&drop (`draggable`/`onDragStart`/`onDragOver`/`onDrop`,
   bez nowej zależności) do listy przedmiotów w `EquippedCard.jsx` — uchwyt ⠿
   (`.equipped-drag-handle`) przy każdym wyposażonym przedmiocie. Upuszczenie
   przenosi przeciągany przedmiot na pozycję docelowego w pełnej tablicy
   `inventory` (zachowując względną kolejność pozostałych) i zapisuje przez
   nowy prop `setInventory` przekazany przez `CharacterScreen` ← `HeroJournal`.
b) W `SpellsScreen.jsx` dodano przełącznik sortowania „Wg poziomu / Wg szkoły”
   (`sortMode`) w pasku filtrów — w trybie „szkoła” lista czarów grupowana jest
   alfabetycznie wg `school` (SPELL_SCHOOL) i filtrowana przyciskami szkół
   (z ikonami `SPELL_SCHOOL_ICONS` i licznikami), analogicznie do filtra poziomów.
   Dodano stan `activeSchool` i tłumaczenia `sortByLevel`/`sortBySchool` (PL/EN).
Przetestowano w przeglądarce (Playwright): przeciąganie zmienia kolejność
przedmiotów (np. Longsword +1 ↔ Plate Armor), sortowanie wg szkoły grupuje
poprawnie (Odrzucanie → Przywoływanie → Surogacja → Wywoływanie), filtrowanie
do jednej szkoły i powrót do sortowania wg poziomu działają bez błędów konsoli.
Pliki: `EquippedCard.jsx`, `SpellsScreen.jsx`, `CharacterScreen.jsx`,
`HeroJournal.jsx`, `translations.js`, `global.css`.

**✅ P5.5 — Rodzaj obrażeń broni jako lista wyboru (wzorem szkół magii) — UKOŃCZONE**
Dodano enum `DAMAGE_TYPE`/`DAMAGE_TYPES_ENUM` w `enums.js` (13 typów: cięte,
kłute, obuchowe + 10 żywiołowych/innych z 5e: kwas, zimno, ogień, siłowe,
piorun, nekrotyczne, trucizna, psychiczne, promieniste, dźwięk), wyeksportowano
jako `DAMAGE_TYPES` z `gameConstants.js`. Dodano tłumaczenia PL/EN
(`LABELS.damageType` + tablica `DAMAGE_TYPES`) w `translations.js`. Pole
tekstowe `damageType` w `InventoryScreen.jsx` zamieniono na `<select>`
analogicznie do wyboru szkoły czaru — zarówno w formularzu dodawania, jak
i przy edycji przedmiotu; podgląd wyświetla przetłumaczoną nazwę przez
nowy helper `displayDamageType`.
Pliki: `enums.js`, `gameConstants.js`, `translations.js`, `InventoryScreen.jsx`.

**✅ P5.6 — Nowe tagi lokacji: miasto, stolica, metropolia — UKOŃCZONE**
Dodano stałą `SUGGESTED_LOCATION_TAGS` (`gameConstants.js`) z wartościami
miasto/stolica/metropolia/wioska/twierdza/świątynia. `TagsEditor` (`shared/ui.jsx`)
otrzymał opcjonalny prop `suggestions` — wyświetla chipsy "+ tag" pod edytorem
dla tagów jeszcze nie dodanych, klikalne do dodania jednym ruchem. Podłączono
w `LocationsScreen.jsx` (`<TagsEditor … suggestions={SUGGESTED_LOCATION_TAGS}/>`).
Dodano tłumaczenia `tagSuggestions` (PL/EN) i style `.tags-suggestions`,
`.tags-suggest-label`, `.tag-suggestion` w `global.css`.
Pliki: `gameConstants.js`, `shared/ui.jsx`, `LocationsScreen.jsx`, `translations.js`, `global.css`.

**✅ P5.7 — Różne ikony dla rodzajów zdolności (cecha rasowa / atut / umiejętność) — UKOŃCZONE**
Dodano mapę `SKILL_CAT_ICONS` w `gameConstants.js` (🎯 umiejętność, 🧬 cecha
rasowa, ⭐ atut), wzorem `ITEM_ICONS`. Ikony wyświetlane są teraz przy: badge'u
kategorii na karcie zdolności, w legendzie kategorii, w przyciskach filtra,
w formularzu dodawania i w selektorze kategorii podczas edycji.
Pliki: `gameConstants.js`, `SkillsScreen.jsx`.

**✅ P5.8 — Różne ikony dla czarów wg szkół magii — UKOŃCZONE**
Dodano mapę `SPELL_SCHOOL_ICONS` w `gameConstants.js` (po jednej ikonie dla
8 szkół + "inna": 🛡️ abjuracja, 🌀 przywołanie, 👁️ wróżbiarstwo, 💫 zauroczenie,
🔥 ewokacja, 🎭 iluzja, 💀 nekromancja, 🔄 transmutacja, ✨ inna). `displaySchool()`
w `SpellsScreen.jsx` dołącza ikonę do nazwy szkoły — widoczne na badge'u czaru
oraz w obu rozwijanych listach wyboru szkoły (formularz dodawania i edycja).
Pliki: `gameConstants.js`, `SpellsScreen.jsx`.
Pliki: `gameConstants.js`, `SpellsScreen.jsx`, opcjonalnie `EquippedCard.jsx`
(zakładka przygotowanych czarów).

**Kolejność realizacji (jeśli zatwierdzone):** P5.2 i P5.6 są najmniejsze/najbezpieczniejsze
(bez nowych enumów), potem P5.7/P5.8 (mapy ikon), potem P5.3/P5.5 (nowe pola/enum +
tłumaczenia), na końcu P5.1 i P5.4 (najbardziej złożone — nowe pola override / drag&drop).

## Ukończone

### ✅ P14 — Pakiet 5 poprawek: ikony tagów, tłumaczenia frakcji, filtry, układ nagłówków — UKOŃCZONE
Pięć powiązanych poleceń użytkownika:
- [x] **P14.1** — Ikony odznak (relacja NPC / typ lokacji / ranga frakcji) owinięte
  w `<span className="badge-icon">` z dopasowanym `font-size: 0.5rem` i
  `vertical-align: -0.04em` (nowa współdzielona klasa w `global.css`) — teraz
  renderują się na wysokości linii tekstu odznaki, proporcjonalnie do reszty.
  Zastosowano w `loc-type` (`LocationsScreen.jsx`) i odznace rangi frakcji
  (`FactionsPanel.jsx`); `rel-badge` w `NPCsScreen.jsx` miał to już wcześniej.
- [x] **P14.2** — Dodano helpery `displayFactionType`/`displayFactionRank`
  (`T.LABELS.factionType`/`factionRank`) w `FactionsPanel.jsx` i użyto ich
  wszędzie: odznaka rangi, filtry typu, formularz dodawania, widok edycji.
  Pole `fac.type` zamieniono ze swobodnego `<input>` na `<select>` z
  `<option value={enum}>{tłumaczenie}</option>`, by nie nadpisywać surowej
  wartości enumu polskim tłumaczeniem (wzorem `displayDamageType` z P5.5).
- [x] **P14.3** — Dodano filtr typu lokacji (z licznikami, wzorem filtra
  frakcji) w `LocationsScreen.jsx` wraz ze stanem `filterType`; filtr relacji
  w `NPCsScreen.jsx` już istniał z wcześniejszego commitu `e93bdca`.
- [x] **P14.4** — Sprawdzono `InventoryScreen`/`SkillsScreen`/`SpellsScreen` —
  licznik i przycisk dodawania były już w rzędzie nagłówka (`screen-col-header`)
  z wcześniejszego commitu `e93bdca`, zmiany nie były potrzebne.
- [x] **P14.5** — Przeniesiono licznik + przycisk dodawania do rzędu nagłówka
  (`screen-col-header`/`col-title`/`col-actions`) w `LocationsScreen.jsx` i
  `FactionsPanel.jsx` (oba dotąd nie przyjmowały nawet propsa `title`);
  `NPCsScreen.jsx` miał to już zrobione. Przy okazji poprawiono licznik lokacji
  z zahardkodowanego angielskiego tekstu na `T.LOCATIONS.count(n)`.

Zweryfikowano wizualnie zrzutami ekranu (Playwright/chromium-cli) każdy
podpunkt osobno — ikony, tłumaczenia, filtry, układ nagłówków na obu
zakładkach (Świat i Wyposażenie), w tym porównanie zachowania `flex-wrap`
nagłówków na wąskich szerokościach (zgodne z istniejącym wzorcem, nie regresja).

---

### ✅ P4.1 — CSS Modules: pilot na SkillsScreen
Utworzono `SkillsScreen.module.css` z klasami `.legend`, `.legendItem`, `.legendDot`, `.legendLabel`, `.countBar`.
Zamieniono inline styles legendy i licznika na klasy z modułu CSS.

### ✅ P4.2 — i18next: warstwa kompatybilności i konfigur