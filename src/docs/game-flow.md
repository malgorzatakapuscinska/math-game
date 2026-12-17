# Game Flow -- Math Game

## Założenia wersji 1.1

- W jednej sesji uczestniczy dokładnie dwóch graczy.
- Jedna `GameSession` może obejmować wiele kolejnych pojedynków
  (`GamePlay`).
- Wyniki graczy są sumowane w ramach sesji.
- Każdy nowy pojedynek otrzymuje własne parametry HP i power.
- Wartości początkowe każdego gracza w pojedynku: `HP = 10`, `power = 0`.
- HP mieści się w zakresie od `MIN_HP = 0` do `MAX_HP = 10`.
- Power mieści się w zakresie od `MIN_POWER = 0` do `MAX_POWER = 6`.
- Powrót do ekranu startowego nie zamyka aktualnej sesji.

## 1. Ekran startowy

Ekran startowy wyświetla dwóch graczy oraz ich statystyki. Dane profili
są pobierane z pliku `/data/players.ts`.

Użytkownik nie wybiera graczy na ekranie startowym — widoczna jest
ustalona para dwóch graczy. Aby rozpocząć grę, klika przycisk **Play**.

Przy pierwszym kliknięciu **Play** zostaje utworzona `GameSession` dla
tej pary graczy. Dla każdego z nich tworzone są dane
`SessionPlayerData` z początkowymi wynikami `wins = 0` i `losses = 0`.

Powrót do ekranu startowego po zakończeniu pojedynku nie kończy ani nie
usuwa aktualnej `GameSession`. W wersji 1.1 pozostajemy przy tych samych
dwóch uczestnikach sesji.

## 2. Rozpoczęcie pojedynczego pojedynku

Po kliknięciu **Play**:

1.  Jeżeli nie ma jeszcze aktywnej sesji, utwórz `GameSession` dla dwóch
    wybranych graczy i przygotuj ich `SessionPlayerData`.
2.  Utwórz nowy `GamePlay` powiązany z aktualną sesją przez `sessionId`.
3.  Przygotuj `GamePlayPlayerData` dla obu graczy.
4.  Zainicjalizuj parametry pojedynku dla obu graczy: `HP = 10` i `power = 0`.
5.  Przygotuj pulę pytań:
    - utwórz `questionsTemplate`,
    - przygotuj roboczą pulę `questions`.
6.  Wybierz pierwszego gracza.
7.  Wyznacz przeciwnika.
8.  Wylosuj pierwsze pytanie.
9.  Wygeneruj cztery możliwe odpowiedzi.
10. Ustaw `RoundState`.
11. Ustaw `gameStarted = true`.
12. Ustaw `gameWinnerId = null`.

Wyniki `wins` i `losses` nie są resetowane przy rozpoczęciu kolejnego
pojedynku. Pozostają w `SessionPlayerData` należącym do `GameSession`.

## 3. Przebieg rundy

Każda runda zawiera jedno pytanie i cztery możliwe odpowiedzi. Tylko
jedna odpowiedź jest poprawna.

Po wybraniu odpowiedzi:

### Poprawna odpowiedź

1.  Zwiększ power gracza o 1, ale nie przekraczaj `MAX_POWER = 6`.
2.  Sprawdź power po zwiększeniu:
    - jeżeli power jest mniejszy niż 2, gracz nie może wykonać ataku,
    - jeżeli power wynosi co najmniej 2, gracz wykonuje atak.
3.  Atak kosztuje 2 punkty power:
    - odejmij 2 punkty power gracza,
    - HP przeciwnika zmniejsza się dokładnie o 1.
4.  HP nie może spaść poniżej `MIN_HP = 0`.

Oznacza to, że przy power równym `0` poprawna odpowiedź zwiększa power
do `1`, ale atak nie następuje. Przy power równym `1` poprawna
odpowiedź zwiększa power do `2`, po czym gracz może zaatakować:
power spada wtedy do `0`, a przeciwnik traci 1 HP.

Power jest więc najpierw zwiększany za poprawną odpowiedź, a dopiero
potem sprawdzamy, czy wystarcza go na atak.

### Błędna odpowiedź

- gracz traci możliwość wykonania ataku w tej rundzie,
- HP żadnego gracza się nie zmienia,
- power gracza się nie zmienia,
- kolejka przechodzi na przeciwnika.

Po rozpatrzeniu odpowiedzi sprawdzany jest warunek zakończenia
pojedynku: HP jednego z graczy osiągnęło `MIN_HP = 0`.

Jeżeli pojedynek trwa dalej:

1.  Przygotuj kolejną rundę.
2.  Wylosuj pytanie z roboczej puli `questions`.
3.  Usuń wykorzystane pytanie z tej puli, aby nie powtórzyło się w tym
    pojedynku.
4.  Wygeneruj cztery możliwe odpowiedzi.
5.  Ustal kolejnego gracza i przeciwnika.
6.  Zaktualizuj `RoundState`.

## 4. Zakończenie pojedynku

Gdy HP jednego z graczy osiągnie 0:

1.  Ustal zwycięzcę.
2.  Ustaw `gameWinnerId` na ID zwycięzcy.
3.  Zaktualizuj wyniki obu graczy w aktualnej `GameSession`:
    - zwycięzca otrzymuje jedno `wins`,
    - przegrany otrzymuje jedno `losses`.
4.  Zaktualizuj historyczne statystyki profili `Player`:
    - zwycięzca otrzymuje jedno `totalWins`,
    - przegrany otrzymuje jedno `totalLosses`.
5.  Ustaw `gameStarted = false`.
6.  Wyświetl `GameInfo` z informacją o zwycięzcy.
7.  Wyświetl pytanie: **Czy chcesz zagrać jeszcze raz?**
    - **Tak**
    - **Nie**

Wyniki sesji aktualizujemy w `SessionPlayerData`, a statystyki
historyczne w `PlayerStats`. Nie zapisujemy `wins` ani `losses` w
`GamePlayPlayerData`.

## 5. Decyzja po zakończeniu pojedynku

### Wybór „Tak"

Rozpocznij kolejny pojedynek w ramach aktualnej `GameSession`:

1.  Pozostań w tej samej sesji i zachowaj jej wyniki.
2.  Utwórz nowy `GamePlay` z nowym identyfikatorem.
3.  Przygotuj nowe `GamePlayPlayerData` dla tych samych dwóch graczy.
4.  Zainicjalizuj od nowa HP i power.
5.  Przygotuj nową pulę pytań.
6.  Wyzeruj `gameWinnerId`.
7.  Rozpocznij nowy pojedynek bez powrotu do ekranu startowego.

### Wybór „Nie"

1.  Wróć do ekranu startowego.
2.  Nie kończ ani nie usuwaj aktualnej `GameSession`.
3.  Zachowaj wyniki obu graczy w sesji.
4.  W wersji 1.1 pozostają ci sami dwaj uczestnicy sesji.
5.  Kolejne kliknięcie **Play** rozpoczyna następny pojedynek w tej
    samej sesji.

**Ważne:** powrót do ekranu startowego nie oznacza zakończenia sesji.
Osobny mechanizm zamykania sesji nie jest jeszcze zaimplementowany.

## 6. Zasady dotyczące pytań

- `questionsTemplate` przechowuje pierwotny zestaw pytań dla danego
  `GamePlay`.
- `questions` jest roboczą pulą pytań.
- Wykorzystane pytanie jest usuwane z roboczej puli.
- Pytania nie powinny powtarzać się w ramach jednego pojedynku.
- Sposób postępowania po wyczerpaniu puli pytań pozostaje do
  ustalenia.

## 7. Zakres wersji 1.1

Wersja 1.1 obejmuje: - dokładnie dwóch graczy w sesji, - pytania
matematyczne, - cztery możliwe odpowiedzi, - sprawdzanie poprawności
odpowiedzi, - początkowe wartości `HP = 10` i `power = 0`, -
zwiększanie power o 1 za poprawną odpowiedź, - atak kosztujący 2 punkty
power, wykonywany po zwiększeniu power, jeśli gracz ma co najmniej 2
punkty, - ograniczenie power do zakresu
`MIN_POWER = 0`–`MAX_POWER = 6`, - ograniczenie HP do zakresu
`MIN_HP = 0`–`MAX_HP = 10`, - utratę kolejki za błędną odpowiedź, -
zmniejszanie HP przeciwnika o 1, - warunek zwycięstwa, - aktualizację wyników sesji, - aktualizację historycznych
statystyk profili, - ekran informacji o zwycięzcy, - możliwość
rozpoczęcia kolejnego pojedynku w tej samej sesji, - powrót do ekranu
startowego bez zamykania sesji.

Wersja 1.1 nie obejmuje: - więcej niż dwóch graczy, - obrony, -
leczenia, - ataków o różnej sile, - dodatkowych
pytań w rundzie, - kart i sklepu, - szczegółowych statystyk
edukacyjnych, - historii pojedynczych odpowiedzi, - mechanizmu zamykania
sesji.
