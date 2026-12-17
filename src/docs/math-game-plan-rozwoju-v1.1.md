# Math Game -- plan prac nad wersją 1.1

## Cel najbliższego etapu

Przebudować działającą grę w sposób kontrolowany, bez ingerowania w
obecny `PlayingTable.vue` do czasu ukończenia i sprawdzenia nowej wersji
komponentu.

Pracujemy na nowym komponencie obok starego. Przenosimy funkcjonalności
stopniowo, testujemy je po każdym kroku i dopiero wtedy przechodzimy
dalej.

## Ustalenia architektoniczne

Wersja 1.1 obsługuje dokładnie dwóch graczy.

### Trzy poziomy danych

1.  **Profil gracza (`Player`)** -- trwałe dane gracza.
2.  **Sesja (`GameSession`)** -- dwóch uczestników i ich wyniki w całej
    sesji.
3.  **Pojedynek (`GamePlay`)** -- jeden pojedynek, pytania, runda oraz
    parametry graczy.

### Modele

- `Player` -- `id`, `name`, `stats`, `coins`.
- `PlayerStats` -- `totalWins`, `totalLosses`.
- `GameSession` -- `id`, `players: SessionPlayerData[]`.
- `SessionPlayerData` -- `id`, `wins`, `losses`.
- `GamePlay` -- `id`, `sessionId`, `players: GamePlayPlayerData[]`,
  `questionsTemplate`, `questions`, `roundState`.
- `GamePlayPlayerData` -- `id`, `hp`, `power`.
- `RoundState` -- `roundNo`, `currentPlayerId`, `opponentId`,
  `currentQuestion`, `answers`.

`roundNo` oznacza numer rundy w obrębie pojedynczego `GamePlay`, a nie
identyfikator pojedynku. Pozostaje w modelu również z myślą o
przyszłym zapisie i odtworzeniu stanu rozgrywki.

- `Question` -- `num1`, `num2`, `answer`.
- `GameConfig` -- `levelId`, `operation`.

`SessionPlayerData` należy do `GameSession`. `GamePlayPlayerData` należy
do `GamePlay`.

### Zasady cyklu życia danych

- Wyniki `wins` i `losses` są przechowywane w sesji i sumują się przez
  kolejne pojedynki.
- `totalWins` i `totalLosses` są statystykami historycznymi profilu.
- `hp` i `power` dotyczą wyłącznie jednego pojedynku.
- Utworzenie nowego `GamePlay` tworzy nowe dane `GamePlayPlayerData` i
  inicjalizuje parametry pojedynku.
- Rozpoczęcie kolejnego pojedynku nie resetuje wyników sesji.
- Powrót do ekranu startowego nie zamyka sesji. W wersji 1.1
  pozostajemy przy tych samych dwóch graczach.
- `gameStarted` i `gameWinnerId` na razie pozostają poza `GamePlay`.

## Plan prac -- checklista

### Etap 0. Aktualizacja i weryfikacja modeli danych

- [x] Zabezpieczyć dotychczasową wersję commitem Git.
- [x] Utworzyć pliki modeli danych.
- [x] Uzgodnić podział danych na profil, sesję i pojedynek.
- [x] Ustalić ekran startowy: dwóch stałych graczy pobieranych z
      `/data/players.ts`, ich statystyki i przycisk **Play**.
- [x] Ustalić początkowe parametry pojedynku: `hp = 10`, `power = 0`.
- [x] Ustalić mechanikę power: poprawna odpowiedź dodaje 1 power,
      następnie atak kosztuje 2 power i odbiera przeciwnikowi 1 HP,
      jeśli gracz ma co najmniej 2 power.
- [x] Potwierdzić, że `roundNo` oznacza numer rundy w pojedynku i
      pozostaje w `RoundState`.
- [x] Przejrzeć wszystkie interfejsy w `types` i porównać je z
      aktualnymi ustaleniami.
- [x] Sprawdzić, czy `PlayerStats` ma jedną wspólną definicję i
      poprawne importy.
- [x] Sprawdzić i ewentualnie zaktualizować `Player` oraz
      `PlayerStats`.
- [x] Sprawdzić i ewentualnie zaktualizować `GameSession` oraz
      `SessionPlayerData`.
- [x] Sprawdzić i ewentualnie zaktualizować `GamePlay` oraz
      `GamePlayPlayerData`.
- [x] Sprawdzić i ewentualnie zaktualizować `RoundState`, w tym
      zachować `roundNo`.
- [x] Sprawdzić `Question` i `GameConfig`.
- [x] Sprawdzić stałe `MIN_POWER`, `MAX_POWER`, `MIN_HP`, `MAX_HP`
      oraz wartości początkowe HP i power.
- [ ] Zaktualizować wszystkie odwołania i importy do właściwych
      typów.
- [ ] Uruchomić projekt i sprawdzić, czy zmiany typów nie
      powodują błędów.
- [ ] Zrobić commit po zakończeniu aktualizacji modeli.

### Etap 1. Nowy komponent -- bez przenoszenia całej logiki

- [ ] Utworzyć nowy komponent, np. `PlayingTableNew.vue`.
- [ ] Pozostawić dotychczasowy `PlayingTable.vue` bez zmian.
- [ ] Podłączyć nowy komponent w kontrolowany sposób, tak aby można
      było łatwo przełączać się między starą i nową wersją.
- [ ] Wyświetlić w nowym komponencie prosty, statyczny widok.
- [ ] Sprawdzić, czy aplikacja uruchamia się i renderuje nowy
      komponent.
- [ ] Zrobić commit stabilnego szkieletu.

### Etap 2. Profile graczy

- [ ] Pobrać dwa profile `Player` z `/data/players.ts`.
- [ ] Wyświetlić obu graczy i ich statystyki na ekranie startowym.
- [ ] Zachować stałą parę graczy — bez wyboru uczestników w v1.1.
- [ ] Sprawdzić, czy identyfikatory profili są poprawnie przekazywane
      dalej.
- [ ] Nie przenosić jeszcze mechaniki pojedynku.
- [ ] Sprawdzić działanie i zrobić commit.

### Etap 3. Sesja

- [ ] Utworzyć `GameSession` dla dwóch graczy z `/data/players.ts`.
- [ ] Utworzyć `SessionPlayerData` dla obu uczestników.
- [ ] Zainicjalizować `wins` i `losses`.
- [ ] Wyświetlić wyniki sesji.
- [ ] Sprawdzić, czy dane sesji są niezależne od parametrów pojedynku.
- [ ] Sprawdzić działanie i zrobić commit.

### Etap 4. Pojedynek

- [ ] Utworzyć `GamePlay` powiązany z `GameSession` przez `sessionId`.
- [ ] Utworzyć `GamePlayPlayerData` dla obu graczy.
- [ ] Zainicjalizować `hp = 10` i `power = 0` dla obu graczy.
- [ ] Wyświetlić parametry pojedynku.
- [ ] Sprawdzić, czy nowy pojedynek otrzymuje świeże parametry.
- [ ] Sprawdzić działanie i zrobić commit.

### Etap 5. Pytania i stan rundy

- [ ] Przenieść lub ponownie wykorzystać generowanie pytań.
- [ ] Przygotować `questionsTemplate`.
- [ ] Przygotować roboczą pulę `questions`.
- [ ] Wylosować pierwsze pytanie.
- [ ] Wygenerować cztery możliwe odpowiedzi.
- [ ] Ustawić `RoundState`.
- [ ] Wyświetlić pytanie i odpowiedzi.
- [ ] Sprawdzić, czy wykorzystane pytania nie powtarzają się w
      pojedynku.
- [ ] Sprawdzić działanie i zrobić commit.

### Etap 6. Mechanika odpowiedzi i pojedynku

- [ ] Przenieść sprawdzanie poprawności odpowiedzi.
- [ ] Za poprawną odpowiedź zwiększać power gracza o 1,
      maksymalnie do `MAX_POWER = 6`.
- [ ] Po zwiększeniu power sprawdzać, czy gracz ma co najmniej
      2 punkty power.
- [ ] Jeśli ma co najmniej 2 power, wykonać atak: odjąć 2 power
      i zmniejszyć HP przeciwnika dokładnie o 1.
- [ ] Jeśli po zwiększeniu power gracz ma mniej niż 2 punkty,
      nie wykonywać ataku.
- [ ] Zabezpieczyć HP przed spadkiem poniżej `MIN_HP = 0`.
- [ ] Przy błędnej odpowiedzi nie zmieniać HP ani power.
- [ ] Po błędnej odpowiedzi przekazywać kolejkę przeciwnikowi.
- [ ] Przygotowywać następną rundę, jeśli pojedynek trwa.
- [ ] Sprawdzać warunek zakończenia pojedynku.
- [ ] Przetestować poprawne i błędne odpowiedzi.
- [ ] Sprawdzić działanie i zrobić commit.

### Etap 7. Zakończenie pojedynku i wyniki

- [ ] Ustalić zwycięzcę.
- [ ] Ustawić `gameWinnerId`.
- [ ] Zaktualizować `SessionPlayerData.wins` zwycięzcy.
- [ ] Zaktualizować `SessionPlayerData.losses` przegranego.
- [ ] Zaktualizować `PlayerStats.totalWins` zwycięzcy.
- [ ] Zaktualizować `PlayerStats.totalLosses` przegranego.
- [ ] Ustawić `gameStarted = false`.
- [ ] Wyświetlić ekran/informację o zwycięzcy.
- [ ] Sprawdzić, czy wyniki są naliczane dokładnie raz.
- [ ] Sprawdzić działanie i zrobić commit.

### Etap 8. Kolejny pojedynek i ekran startowy

- [ ] Po wybraniu „Tak" utworzyć nowy `GamePlay` w tej samej
      `GameSession`.
- [ ] Zachować wyniki `SessionPlayerData`.
- [ ] Utworzyć nowe `GamePlayPlayerData` i zainicjalizować HP oraz
      power.
- [ ] Przygotować nową pulę pytań.
- [ ] Po wybraniu „Nie" wrócić do ekranu startowego.
- [ ] Nie usuwać ani nie zamykać `GameSession`.
- [ ] Pozostawić tych samych dwóch uczestników sesji.
- [ ] Sprawdzić cały przebieg i zrobić commit.

### Etap 9. Dostosowanie i porządki

- [ ] Dostosować `PlayerPanel`.
- [ ] Dostosować `QuestionPanel`.
- [ ] Dostosować `AnswersPanel`.
- [ ] Dostosować `GameInfo`.
- [ ] Usunąć nieaktualne odwołania do starych struktur w nowym
      komponencie.
- [ ] Sprawdzić, czy odpowiedzialności komponentów są czytelne.
- [ ] Porównać zachowanie nowej wersji ze starą.

### Etap 10. Wydzielenie logiki

Dopiero po ustabilizowaniu nowego komponentu:

- [ ] Utworzyć `useGameSession.ts`.
- [ ] Przenosić do composable logikę etapami.
- [ ] Po każdym przeniesieniu sprawdzać działanie.
- [ ] Pozostawić w komponencie obsługę prezentacji i interakcji UI.
- [ ] Sprawdzić cały przebieg po wydzieleniu logiki.

### Etap 11. Test końcowy

- [ ] Rozpoczęcie pojedynku dwóch graczy.
- [ ] Poprawna odpowiedź i atak.
- [ ] Błędna odpowiedź i zmiana kolejki.
- [ ] Zmiana HP.
- [ ] Zakończenie pojedynku.
- [ ] Aktualizacja wyników sesji.
- [ ] Aktualizacja statystyk profili.
- [ ] Ponowny pojedynek w tej samej sesji.
- [ ] Powrót do ekranu startowego bez zamknięcia sesji.
- [ ] Sprawdzenie, czy wyniki sesji przetrwały powrót do ekranu
      startowego.

## Zasady pracy

1.  Jedna mała zmiana naraz.
2.  Po każdej zmianie uruchamiamy aplikację i sprawdzamy efekt.
3.  Nie przenosimy całego starego komponentu na raz.
4.  Stary `PlayingTable.vue` pozostaje nietknięty do czasu ukończenia
    nowej wersji.
5.  Jeśli model lub podział odpowiedzialności okaże się niewłaściwy,
    zatrzymujemy się i poprawiamy go przed dalszą pracą.
6.  Commitujemy stabilne etapy.
7.  Nie dodajemy funkcjonalności spoza zakresu wersji 1.1.
8.  Nie wdrażamy teraz Pinia, backendu ani bazy danych.

## Poza zakresem wersji 1.1

- więcej niż dwóch graczy;
- dodatkowe decyzje dotyczące wydawania zdobytych zasobów, np.
  obrona lub leczenie;
- ataki o różnej sile;
- karty i sklep;
- szczegółowe statystyki edukacyjne i historia odpowiedzi;
- zapis i wznawianie przerwanej sesji (pole `roundNo` pozostaje
  przygotowane jako część informacji potrzebnych do przyszłego
  odtworzenia stanu pojedynku);
- mechanizm trwałego zamykania sesji;
- Pinia, backend i baza danych.

**Zasada nadrzędna: nową wersję budujemy obok starej, małymi krokami.
Każdy etap ma działać i mieć sens, zanim przejdziemy do następnego.**
