# Math Game -- plan rozwoju projektu

## 1. Cel projektu

Math Game to gra łącząca naukę matematyki z mechaniką pojedynku. Projekt
ma rozwijać się etapami, bez dokładania zbyt wielu funkcji naraz.

Docelowo gra będzie miała dwa główne kierunki: - **edukacyjny** --
ćwiczenie działań matematycznych i rozwijanie sprawności liczenia; -
**rozrywkowy** -- pojedynki, postacie, rozwój graczy, karty i dodatkowe
mechaniki.

Najważniejsza zasada: najpierw stabilna, działająca podstawowa gra, a
dopiero później kolejne systemy.

## 2. Wersja 1.1 -- podstawowa mechanika pojedynku

Wersja 1.1 ma być możliwie prosta. Jej celem jest sprawdzenie, czy
podstawowa pętla rozgrywki działa poprawnie i daje frajdę.

### Przebieg tury

1.  Gracz otrzymuje pytanie matematyczne.
2.  Wybiera odpowiedź.
3.  Jeśli odpowiedź jest poprawna, automatycznie wykonuje atak.
4.  Jeśli odpowiedź jest błędna, traci możliwość wykonania ataku, a
    kolejka przechodzi na przeciwnika.

### Zasady obrażeń

-   Każda poprawna odpowiedź oznacza atak o wartości dokładnie **1 HP**.
-   Przeciwnik traci 1 punkt HP.
-   Gracze zadają obrażenia wyłącznie sobie nawzajem.
-   Błędna odpowiedź nie powoduje utraty HP ani innych zasobów.
-   Błędna odpowiedź oznacza jedynie koniec tury danego gracza.

### Czego jeszcze nie ma w wersji 1.1

-   obrony;
-   leczenia;
-   zwiększania mocy ataku;
-   dodatkowych pytań i mechaniki ryzyka;
-   kart i sklepu;
-   rozbudowanego systemu rozwoju postaci.

Priorytetem jest stabilna i poprawnie działająca podstawowa mechanika
pojedynku.

## 3. Kolejne rozszerzenie -- dodatkowe akcje i ryzyko

Po dopracowaniu wersji 1.1 można rozbudować turę o wybór akcji.

Po poprawnej odpowiedzi gracz mógłby wybrać jedną z możliwości: -
**atak** -- zadaje obrażenia przeciwnikowi; - **leczenie** -- odzyskuje
część własnego HP; - **zwiększenie mocy** -- wzmacnia przyszłe ataki.

Szczegółowe wartości i ograniczenia tych akcji będą wymagały osobnego
zaprojektowania i przetestowania.

### Wstępny pomysł na mechanikę ryzyka

Gracz mógłby zdecydować się na dodatkowe pytanie i wybrać poziom
ryzyka: - 3; - 5; - 10.

Każda wartość odpowiadałaby innemu poziomowi trudności dodatkowego
pytania. Im trudniejsze pytanie, tym większa możliwa korzyść.

-   Poprawna odpowiedź dawałaby dodatkową korzyść.
-   Błędna odpowiedź oznaczałaby utratę zaryzykowanej części korzyści i
    koniec tury.

To na razie pomysł roboczy. Zasady, wartości i balans wymagają
dopracowania. Mechanika ryzyka nie należy do wersji 1.1.

## 4. Profile graczy i progresja

W projekcie należy rozdzielić trwałe dane profilu gracza od statystyk
konkretnej rozgrywki.

### Player -- dane trwałe

Przykładowe dane: - `id`; - `name`; - `totalWins` -- łączna liczba
zwycięstw we wszystkich grach; - `points` -- trwała waluta, którą można
będzie wydawać w sklepie; - `cards` -- identyfikatory posiadanych kart.

### SessionPlayer -- dane w bieżącej sesji

Przykładowe dane: - `playerId`; - `hp`; - `power`; - `wins` -- liczba
zwycięstw w bieżącej sesji.

Liczba zwycięstw i punkty są odrębnymi wartościami. W przyszłości po
wygranej można będzie: - zwiększyć `SessionPlayer.wins`; - zwiększyć
`Player.totalWins`; - przyznać graczowi `Player.points`.

Wydawanie punktów w sklepie nie zmniejsza liczby zwycięstw.

## 5. System kart i sklep

To przyszły element projektu, nie część wersji 1.1.

Planowane możliwości: - kolekcjonowanie kart; - kupowanie kart za
zdobyte punkty; - wykorzystywanie kart podczas rozgrywki; - ewentualne
ulepszanie kart lub rozwijanie ich poziomów.

Na początku `cards` może być prostą tablicą identyfikatorów kart. Jeśli
system się rozrośnie, model będzie można rozszerzyć o ilości, poziomy
lub ulepszenia.

## 6. Tryby gry

Docelowo rozważane są dwa tryby:

-   **PvE** -- gracz kontra komputer (AI);
-   **PvP** -- gracz kontra drugi gracz, a potencjalnie także rozgrywki
    dla 3--4 uczestników.

Wersja 1.1 skupia się na prostym pojedynku dwóch graczy, z
naprzemiennymi turami i pytaniami z mnożenia.

## 7. Rozwój matematyczny

Zakres matematyczny można rozszerzać stopniowo, w miarę dopracowywania
mechaniki gry.

Możliwe kolejne zagadnienia: - dodawanie; - odejmowanie; - mnożenie; -
dzielenie; - ułamki zwykłe; - ułamki dziesiętne; - porównywanie
ułamków; - kolejne zagadnienia szkolne.

Nie trzeba implementować wszystkich typów zadań od razu. Każdy nowy
zakres można dodawać jako osobny etap.

## 8. Interfejs i sposób rozgrywki

Docelowo rozważany jest wspólny ekran gry oraz prywatne urządzenia
graczy.

### Wspólny ekran / plansza

Mógłby pokazywać: - pytanie matematyczne; - postacie graczy; - poziom
HP; - efekty akcji; - informację o kolejce; - wynik rozgrywki.

### Prywatne urządzenia graczy

Telefon lub tablet mógłby służyć do: - wybierania odpowiedzi; - obsługi
prywatnych kart; - zarządzania własnymi zasobami.

Wspólne pytanie powinno być widoczne dla wszystkich, natomiast prywatne
karty -- tylko dla właściciela.

To kierunek rozwoju interfejsu, a nie wymaganie dla pierwszej wersji. Na
początku można pozostać przy jednym ekranie.

## 9. Architektura projektu

Wstępnie proponowana struktura:

``` text
src/
  components/
    PlayingTable.vue
    PlayerPanel.vue
    QuestionPanel.vue
    AnswersPanel.vue
    GameInfo.vue
  composables/
    useGameSession.ts
  types/
    player.ts
    session-player.ts
    game-session.ts
    round-state.ts
    question.ts
  utils/
    shuffle.ts
    generateQuestions.ts
    getRandomIndex.ts
  data/
    game-rules.ts
```

### Główne modele

-   `Player` -- trwałe dane profilu gracza.
-   `SessionPlayer` -- statystyki gracza w konkretnej sesji.
-   `GameSession` -- cała rozgrywka: uczestnicy, rundy, konfiguracja,
    status i zwycięzca.
-   `GameRound` -- dane pojedynczej rundy, np. pytanie, odpowiedzi,
    status i aktywny gracz.

Przykładowe statusy: - `GameStatus`:
`waiting | ready | playing | paused | finished`; - `RoundStatus`:
`waiting | playing | finished`.

`PlayingTable.vue` powinien docelowo odpowiadać głównie za prezentację.
Logika sesji może zostać przeniesiona do `useGameSession.ts`, a funkcje
pomocnicze do `utils`.

Na tym etapie nie ma potrzeby wdrażania Pinia, backendu ani bazy danych.
Najpierw należy uporządkować modele i logikę lokalną.

## 10. Dalsze możliwości

Po sprawdzeniu podstawowej wersji można rozważyć: - zapis profili i
postępów graczy; - zapis historii rozgrywek; - trwałą walutę i sklep; -
kolekcję kart; - tryb PvE z przeciwnikiem sterowanym przez AI; - tryb
PvP dla większej liczby graczy; - wspólną planszę i prywatne kontrolery
na telefonach lub tabletach; - kolejne działy matematyki.

To lista kierunków, a nie zobowiązanie do realizacji wszystkich funkcji.

## 11. Zasada etapowego rozwoju

Projekt rozwijamy małymi krokami:

1.  Dopracować podstawową mechanikę wersji 1.1.
2.  Uporządkować modele danych i logikę sesji.
3.  Przetestować rozgrywkę i poprawić błędy.
4.  Dopiero potem dodawać kolejne akcje i mechaniki.
5.  Rozbudowywać profile, karty, tryby gry i zakres matematyczny wtedy,
    gdy będzie na to gotowa podstawa.

**Najważniejsze: nie komplikować działającej gry przedwcześnie. Najpierw
solidny fundament, potem dodatki.**
