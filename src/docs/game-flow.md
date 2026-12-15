# Game Flow -- Math Game

## 1. Ekran startowy

Ekran startowy jest obecnie prostym ekranem wyboru graczy: - użytkownik
wybiera imiona graczy, - uruchamia grę przyciskiem **Play**.

Na tym etapie ekran startowy nie oznacza utworzenia ani zamknięcia
sesji. Powrót do niego nie kończy `GameSession`.

## 2. Rozpoczęcie pojedynczego pojedynku

Po kliknięciu **Play**:

1.  Utwórz nowy `GamePlay`.
2.  Wybierz uczestników pojedynku na podstawie wybranych graczy.
3.  Przygotuj `SessionPlayerData` dla każdego uczestnika.
4.  Zainicjalizuj parametry pojedynku: HP, power, wins i losses.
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

## 3. Przebieg rundy

Każda runda zawiera jedno pytanie i cztery możliwe odpowiedzi. Tylko
jedna odpowiedź jest poprawna.

Po wybraniu odpowiedzi:

### Poprawna odpowiedź

- gracz wykonuje automatyczny atak,
- HP przeciwnika zmniejsza się dokładnie o 1,
- HP nie może spaść poniżej 0.

### Błędna odpowiedź

- gracz traci możliwość wykonania ataku w tej rundzie,
- HP żadnego gracza się nie zmienia,
- power żadnego gracza się nie zmienia,
- kolejka przechodzi na przeciwnika.

Po rozpatrzeniu odpowiedzi sprawdzany jest warunek zakończenia
pojedynku: HP jednego z graczy osiągnęło 0.

Jeżeli pojedynek trwa dalej: 1. Przygotuj kolejną rundę. 2. Wylosuj
pytanie z roboczej puli `questions`. 3. Usuń wykorzystane pytanie z tej
puli, aby nie powtórzyło się w tym pojedynku. 4. Wygeneruj cztery
możliwe odpowiedzi. 5. Ustal kolejnego gracza i przeciwnika. 6.
Zaktualizuj `RoundState`.

## 4. Zakończenie pojedynku

Gdy HP jednego z graczy osiągnie 0:

1.  Ustal zwycięzcę.
2.  Ustaw `gameWinnerId` na ID zwycięzcy.
3.  Zaktualizuj wyniki w bieżącym `GamePlay`:
    - zwycięzca otrzymuje `wins`,
    - przegrany otrzymuje `losses`.
4.  Zaktualizuj historyczne statystyki profili `Player`:
    - `totalWins`,
    - `totalLosses`.
5.  Ustaw `gameStarted = false`.
6.  Wyświetl `GameInfo` z informacją o zwycięzcy.
7.  Wyświetl pytanie: **Czy chcesz zagrać jeszcze raz?**
    - **Tak**
    - **Nie**

## 5. Decyzja po zakończeniu pojedynku

### Wybór „Tak"

Rozpocznij kolejny pojedynek w ramach aktualnej `GameSession`:

1.  Utwórz nowy `GamePlay`.
2.  Wybierz uczestników kolejnego pojedynku.
3.  Przygotuj nowe `SessionPlayerData` i zainicjalizuj parametry
    pojedynku.
4.  Przygotuj nową pulę pytań.
5.  Wyzeruj `gameWinnerId`.
6.  Rozpocznij nowy pojedynek bez powrotu do ekranu startowego.

### Wybór „Nie"

1.  Wróć do ekranu startowego.
2.  Nie kończ ani nie usuwaj aktualnej `GameSession`.
3.  Sesja pozostaje w pamięci aplikacji.
4.  Na ekranie startowym można ponownie wybrać graczy i rozpocząć grę
    przyciskiem **Play**.

**Ważne:** obecnie powrót do ekranu startowego nie oznacza zakończenia
sesji. Osobny mechanizm zamykania sesji nie jest jeszcze
zaimplementowany.

## 6. Zasady dotyczące pytań

- `questionsTemplate` przechowuje pierwotny zestaw pytań dla danego
  `GamePlay`.
- `questions` jest roboczą pulą pytań.
- Wykorzystane pytanie jest usuwane z roboczej puli.
- Pytania nie powinny powtarzać się w ramach jednego pojedynku.
- Sposób postępowania po wyczerpaniu puli pytań pozostaje do
  ustalenia.

## 7. Zakres wersji 1.1

Wersja 1.1 obejmuje: - pytania matematyczne, - cztery możliwe
odpowiedzi, - sprawdzanie poprawności odpowiedzi, - automatyczny atak za
poprawną odpowiedź, - utratę kolejki za błędną odpowiedź, - zmniejszanie
HP przeciwnika o 1, - warunek zwycięstwa, - aktualizację wygranych i
przegranych, - ekran informacji o zwycięzcy, - możliwość rozpoczęcia
kolejnego pojedynku w tej samej sesji, - powrót do ekranu startowego bez
zamykania sesji.

Wersja 1.1 nie obejmuje: - obrony, - leczenia, - zwiększania mocy, -
ataków o różnej sile, - dodatkowych pytań w rundzie, - kart i sklepu, -
szczegółowych statystyk edukacyjnych, - historii pojedynczych
odpowiedzi, - mechanizmu zamykania sesji.
