# Model danych -- Math Game

## Założenie architektoniczne

Dane gry są podzielone na trzy poziomy:

1.  **Player** -- trwały profil gracza.
2.  **GameSession** -- sesja obejmująca dwóch graczy i wiele kolejnych
    pojedynków.
3.  **GamePlay** -- pojedynczy pojedynek rozgrywany w ramach sesji.

Każdy poziom przechowuje tylko dane należące do jego zakresu. Dzięki
temu wyniki sesji nie mieszają się z parametrami pojedynczego pojedynku.

## GameConfig

Opisuje konfigurację nowej gry.

**Przechowuje:** - `levelId` - `operation`

**Odpowiada za:** - wybór poziomu trudności, - wybór rodzaju działań
matematycznych.

**Nie przechowuje:** - pytań, - graczy, - stanu rozgrywki.

## Player

Opisuje trwały profil pojedynczego gracza.

**Przechowuje:** - `id` - `name` - `stats: PlayerStats` - `coins`

**Odpowiada za:** - identyfikację gracza, - przechowywanie danych
profilu, - przechowywanie statystyk historycznych, - przechowywanie
stanu waluty gracza.

**Nie przechowuje:** - parametrów HP i power bieżącego pojedynku, -
wyników bieżącej sesji, - aktualnego stanu rundy, - pytań i odpowiedzi.

## PlayerStats

Opisuje historyczne statystyki profilu gracza.

**Przechowuje:** - `totalWins` - `totalLosses`

**Odpowiada za:** - przechowywanie łącznej liczby wygranych i
przegranych pojedynków gracza, niezależnie od sesji.

## GameSession

Opisuje sesję obejmującą wiele pojedynków.

W wersji 1.1 sesja ma dokładnie dwóch graczy.

**Przechowuje:** - `id` - `players: SessionPlayerData[]`

**Odpowiada za:** - identyfikację sesji, - przechowywanie dwóch
uczestników sesji, - przechowywanie wyników uczestników sumowanych przez
kolejne pojedynki w tej sesji.

**Nie przechowuje:** - HP i power z pojedynczego pojedynku, - pytań, -
stanu rundy.

## SessionPlayerData

Opisuje gracza uczestniczącego w sesji.

**Przechowuje:** - `id` -- identyfikator profilu `Player`, - `wins` --
liczba wygranych pojedynków w tej sesji, - `losses` -- liczba
przegranych pojedynków w tej sesji.

**Odpowiada za:** - przechowywanie wyników gracza w ramach całej
sesji, - zachowanie tych wyników pomiędzy kolejnymi pojedynkami tej
samej sesji.

**Nie przechowuje:** - HP, - power, - pytań i odpowiedzi, - statystyk
historycznych profilu.

## GamePlay

Opisuje jeden konkretny pojedynek odbywający się w ramach `GameSession`.

**Przechowuje:** - `id` - `sessionId` -
`players: GamePlayPlayerData[]` - `questionsTemplate` - `questions` -
`roundState: RoundState`

**Odpowiada za:** - przechowywanie stanu pojedynczego pojedynku, -
powiązanie pojedynku z sesją, - przechowywanie parametrów dwóch graczy w
tym pojedynku, - zarządzanie pulą pytań, - przechowywanie aktualnego
stanu rundy.

**Nie przechowuje:** - wyników sumowanych w całej sesji (`wins`,
`losses`), - statystyk historycznych profili.

### Pula pytań

- `questionsTemplate` -- pierwotny, niezmienny zestaw pytań utworzony
  na początku pojedynku.
- `questions` -- robocza pula pytań, z której losujemy pytania i
  usuwamy wykorzystane.

Pytania nie powinny powtarzać się w ramach jednego pojedynku.

Sposób postępowania po wyczerpaniu puli pytań pozostaje do ustalenia.

## GamePlayPlayerData

Opisuje parametry gracza w pojedynczym pojedynku.

**Przechowuje:** - `id` -- identyfikator profilu `Player`, - `hp`, -
`power`.

**Odpowiada za:** - przechowywanie aktualnego HP gracza w pojedynku, -
przechowywanie aktualnej mocy gracza w pojedynku.

**Nie przechowuje:** - wyników sesji (`wins`, `losses`), - statystyk
historycznych profilu, - pytań i odpowiedzi.

Przy utworzeniu nowego `GamePlay` tworzone są nowe dane
`GamePlayPlayerData`. Parametry pojedynku są inicjalizowane od początku,
natomiast wyniki w `SessionPlayerData` pozostają bez zmian.

## Question

Opisuje jedno pytanie matematyczne.

**Przechowuje:** - `num1` - `num2` - `answer`

**Odpowiada za:** - dane potrzebne do wyświetlenia pytania, - poprawną
odpowiedź.

**Nie przechowuje:** - możliwych odpowiedzi, - informacji o graczu, -
informacji o udzielonej odpowiedzi.

## RoundState

Opisuje aktualną rundę w ramach `GamePlay`.

**Przechowuje:** - `roundNo` - `currentPlayerId` - `opponentId` -
`currentQuestion` - `answers`

**Odpowiada za:** - informacje potrzebne do rozegrania aktualnej
rundy, - określenie gracza odpowiadającego i jego przeciwnika, -
przechowywanie aktualnego pytania i możliwych odpowiedzi.

**Nie przechowuje:** - HP graczy, - mocy graczy, - konfiguracji gry, -
historii całej rozgrywki.

## Podział danych -- podsumowanie

Poziom Model Zakres danych

---

Cała gra `Player` Trwały profil gracza
Cała gra `PlayerStats` Historyczne wygrane i przegrane
Sesja `GameSession` Identyfikator sesji i dwóch uczestników
Sesja `SessionPlayerData` Wyniki gracza w całej sesji
Pojedynek `GamePlay` Jeden pojedynek, pytania i stan rundy
Pojedynek `GamePlayPlayerData` HP i power gracza w tym pojedynku
Runda `RoundState` Aktualne pytanie, kolejka i odpowiedzi

## Stan sterujący aplikacji

Poza powyższymi interfejsami pozostają na razie: - `gameStarted` -
`gameWinnerId`

Są to zmienne sterujące przebiegiem gry w komponencie. Ich docelowe
umiejscowienie zostanie ustalone później.

## Statystyki edukacyjne

Na obecnym etapie nie implementujemy historii pojedynczych odpowiedzi
ani szczegółowych statystyk edukacyjnych. Projektowanie tego mechanizmu
odkładamy na później.

## Zapisywanie i wznawianie gry

Docelowo model `GamePlay` powinien umożliwiać zapisanie i odtworzenie
stanu przerwanego pojedynku. Szczegóły mechanizmu zapisu zostaną
ustalone w osobnym etapie projektu.
