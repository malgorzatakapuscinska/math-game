# Model danych

## GameConfig

Opisuje konfigurację nowej gry.

**Przechowuje:** - `levelId` - `operation`

**Odpowiada za:** - wybór poziomu trudności - wybór rodzaju działań
matematycznych

**Nie przechowuje:** - pytań - graczy - stanu rozgrywki

## Player

Opisuje trwały profil pojedynczego gracza.

**Przechowuje:** - `id` - `name` - `stats: PlayerStats` - `coins`

**Odpowiada za:** - identyfikację gracza - przechowywanie danych
profilu - przechowywanie statystyk historycznych - przechowywanie stanu
waluty gracza

**Nie przechowuje:** - parametrów HP i power bieżącej rozgrywki -
aktualnego stanu rundy - pytań i odpowiedzi

## PlayerStats

Opisuje historyczne statystyki gracza.

**Przechowuje:** - `totalWins` - `totalLosses`

**Odpowiada za:** - przechowywanie łącznej liczby wygranych i
przegranych pojedynków

## GameSession

Opisuje sesję użytkowników, która może obejmować wiele rozgrywek.

**Przechowuje:** - `id` - `players` -- tablica identyfikatorów profili
graczy

**Odpowiada za:** - identyfikację sesji - określenie uczestników sesji

**Nie przechowuje:** - parametrów graczy w pojedynczej rozgrywce -
pytań - stanu rundy - wyników pojedynczej rozgrywki

## SessionPlayerData

Opisuje dane gracza uczestniczącego w pojedynczej rozgrywce.

**Przechowuje:** - `id` -- identyfikator profilu `Player` - `hp` -
`power` - `wins` - `losses`

**Odpowiada za:** - przechowywanie aktualnych parametrów gracza w
rozgrywce - przechowywanie liczby wygranych i przegranych pojedynków w
tej rozgrywce

**Nie przechowuje:** - danych profilu - statystyk historycznych - pytań
i odpowiedzi

## GamePlay

Opisuje jedną konkretną rozgrywkę odbywającą się w ramach `GameSession`.

**Przechowuje:** - `id` - `sessionId` - `players: SessionPlayerData[]` -
`questionsTemplate` - `questions` - `roundState: RoundState`

**Odpowiada za:** - przechowywanie stanu pojedynczej rozgrywki -
powiązanie rozgrywki z sesją - przechowywanie uczestników i ich
parametrów - zarządzanie pulą pytań - przechowywanie aktualnego stanu
rundy

### Pula pytań

- `questionsTemplate` -- pierwotny, niezmienny zestaw pytań utworzony
  na początku rozgrywki.
- `questions` -- robocza pula pytań, z której losujemy pytania i
  usuwamy wykorzystane.

Pytania nie powinny powtarzać się w ramach jednej rozgrywki.

Sposób postępowania po wyczerpaniu puli pytań pozostaje do ustalenia.

## Question

Opisuje jedno pytanie matematyczne.

**Przechowuje:** - `num1` - `num2` - `answer`

**Odpowiada za:** - dane potrzebne do wyświetlenia pytania - poprawną
odpowiedź

**Nie przechowuje:** - możliwych odpowiedzi - informacji o graczu -
informacji o udzielonej odpowiedzi

## RoundState

Opisuje aktualną rundę w ramach `GamePlay`.

**Przechowuje:** - `roundNo` - `currentPlayerId` - `opponentId` -
`currentQuestion` - `answers`

**Odpowiada za:** - informacje potrzebne do rozegrania aktualnej rundy -
określenie gracza odpowiadającego i jego przeciwnika - przechowywanie
aktualnego pytania i możliwych odpowiedzi

**Nie przechowuje:** - HP graczy - mocy graczy - konfiguracji gry -
historii całej rozgrywki

## Podział danych

### Player

Trwały profil i statystyki historyczne gracza.

### GameSession

Sesja użytkowników i lista uczestniczących w niej graczy.

### GamePlay

Jedna konkretna rozgrywka, jej uczestnicy, pytania i aktualny stan.

### RoundState

Aktualna runda w ramach pojedynczej rozgrywki.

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
stanu przerwanej rozgrywki. Szczegóły mechanizmu zapisu zostaną ustalone
w osobnym etapie projektu.
