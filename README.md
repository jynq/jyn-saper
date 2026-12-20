# Saper

Gra Saper w przeglądarce, napisana w React 19 i TypeScript (Vite, SCSS modules).

## Uruchomienie

Wymagany Node.js (testowane na `v23.7.0`).

```bash
npm install
npm run dev      # serwer deweloperski, domyślnie http://localhost:5173
npm run test     # testy (vitest)
npm run lint     # ESLint
npm run build    # sprawdzenie typów i build produkcyjny
```

## Funkcje

- **Plansze:** gotowe plansze z pliku `src/data/saper-plansze.json` oraz trzy losowe poziomy: Łatwy (9×9, 10 min), Średni (16×16, 40 min) i Trudny (30×16, 99 min).
- **Bezpieczny start:** pierwsze kliknięcie nigdy nie trafia na minę. Na losowych planszach miny są rozmieszczane dopiero po pierwszym ruchu, z pominięciem klikniętego pola i jego sąsiadów.
- **Rozgrywka:** kaskadowe odkrywanie pustych pól, flagi, odkrywanie sąsiadów kliknięciem w cyfrę (chording), licznik min, zegar i najlepszy czas dla każdej planszy zapisywany w `localStorage`.
- **Koniec gry:** komunikat o wygranej lub przegranej z przyciskiem „Zagraj jeszcze raz”; po przegranej widać wszystkie miny, minę, która wybuchła, i błędnie postawione flagi.
- **Wygląd:** tryb ciemny (wg ustawień systemu), układ dopasowany do telefonu, animacje wyłączane przy `prefers-reduced-motion`.

## Sterowanie

| Akcja | Mysz | Klawiatura |
| --- | --- | --- |
| Odkryj pole | lewy przycisk | `Enter` / spacja |
| Postaw / zdejmij flagę | prawy przycisk | `F` |
| Ruch po planszy | – | strzałki |

Na ekranach dotykowych flagi stawia się po włączeniu trybu flag przełącznikiem pod planszą.

## Struktura

```
src/
  logic/board.ts       logika planszy (czyste funkcje: tworzenie, odkrywanie, flagi)
  logic/random.ts      losowanie min dla losowych poziomów
  data/levels.ts       lista poziomów (z pliku JSON i losowych)
  hooks/useMinesweeper.ts  stan gry, zegar, najlepsze czasy
  components/          Board, Cell, StatusBar, LevelSelector, GameResult
  styles/_variables.scss   wspólne zmienne (kolory, odstępy, motyw ciemny)
```

## Dane plansz

Wczytywanie poziomów z JSON-a jest odporne na błędy w danych: zduplikowane miny są scalane, miny spoza planszy pomijane, a licznik min liczy faktyczne miny zamiast deklarowanego `mineCount`.
