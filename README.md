# Saper

Implementacja gry Saper z planszami wczytywanymi ze statycznego pliku JSON (`src/data/saper-plansze.json`), zgodnie z zadaniem rekrutacyjnym.

## 1. Jak uruchomić

```bash
npm install
npm run dev
```

Aplikacja wystartuje pod adresem podanym w terminalu (domyślnie `http://localhost:5173`).

Testy:

```bash
npm run test
```

Sprawdzenie kompilacji i produkcyjnego buildu:

```bash
npm run build
```

## 2. Co zrobiłem, a czego nie i dlaczego

Zrobiłem całość wymaganego zakresu:

- logikę planszy w `src/logic/board.ts` zgodnie z narzuconym kontraktem i jako czyste, niemutujące funkcje;
- wczytywanie poziomów z `src/data/saper-plansze.json`, wybór poziomu i restart bieżącej planszy;
- bezpieczne pierwsze odkrycie, kaskadowe odkrywanie pól, flagowanie oraz blokadę ruchów po wygranej lub przegranej;
- interfejs w React i TypeScript: komponenty planszy, pól, paska stanu i wyboru poziomu; lewy przycisk odkrywa, prawy stawia lub usuwa flagę, a po przegranej miny są widoczne;
- licznik pozostałych min obliczany na podstawie faktycznych min na planszy i liczby postawionych flag;
- style SCSS w konwencji BEM, ze wspólnymi zmiennymi CSS dla kolorów, odstępów i rozmiarów oraz osobnymi kolorami cyfr 1-8;
- cztery testy jednostkowe funkcji z `board.ts`, obejmujące kaskadę, bezpieczne pierwsze odkrycie, wygraną i flagi.

Nie dodałem funkcji wykraczających poza zakres zadania, obsługa klawiatury czy walidacja danych przez dodatkową bibliotekę. Dzięki temu implementacja pozostała skupiona na wymaganym kontrakcie i regułach gry. Nie użyłem też bibliotek UI, frameworka CSS ani gotowej implementacji sapera.

### Odświeżenie interfejsu

- nowa szata graficzna: karta z planszą, zaokrąglone „wypukłe” pola, czytelniejsze kolory cyfr, tryb ciemny (`prefers-color-scheme`) i układ dopasowany do telefonu;
- pasek stanu z licznikiem min, przyciskiem nowej gry z buźką i zegarem; najlepszy czas dla każdej planszy zapisywany w `localStorage`;
- komunikat o wygranej / przegranej z przyciskiem „Zagraj jeszcze raz”; po przegranej wyróżniona mina, która wybuchła, oraz błędnie postawione flagi;
- tryb stawiania flag (przełącznik pod planszą) dla ekranów dotykowych, gdzie nie ma prawego przycisku;
- obsługa klawiatury: strzałki przesuwają fokus po planszy, `Enter`/spacja odkrywa, `F` stawia flagę; pola mają opisy dla czytników ekranu;
- animacje odkrywania pól wyłączane przy `prefers-reduced-motion`.

### Losowe plansze

Oprócz plansz z pliku są trzy losowe poziomy: **Łatwy** (9×9, 10 min), **Średni** (16×16, 40 min) i **Trudny** (30×16, 99 min). Miny są losowane (`src/logic/random.ts`) dopiero przy pierwszym kliknięciu, z pominięciem klikniętego pola i jego sąsiadów, więc pierwszy ruch zawsze otwiera fragment planszy. Każdy restart to nowy układ min. Rozmiar pól dopasowuje się do liczby kolumn i wierszy, żeby duże plansze mieściły się na ekranie.

## 3. Co znalazłem w danych

W `saper-plansze.json` kilka poziomów zawiera dane, które wymagały obsługi w `createBoard`:

- **`bliznieta`** – zduplikowana mina `[2, 2]` występuje dwa razy na liście. Pozycje min zbieram do `Set<number>` indeksów, więc duplikat po prostu się scala i nie wpływa na liczbę realnych min na planszy.
- **`za-plotem`** – mina `[8, 3]` przy planszy o szerokości 8 (poprawne współrzędne x to 0-7) wykracza poza planszę. Takie współrzędne są odfiltrowywane przez `isInBounds` przy budowaniu planszy.
- **`rachmistrz`** – deklarowane `mineCount: 10`, a lista `mines` zawiera 12 pozycji. Licznik pozostałych min w interfejsie liczę na podstawie faktycznych min na planszy (`board.cells`), nie z pola `mineCount` w danych, więc rozjazd nie psuje licznika.
- **`ciasno`** – plansza 3x3 z 9 minami, czyli 100% pól to miny. Pierwsze odkrycie nie może być bezpieczne (nie ma żadnego wolnego pola, na które przenieść minę), więc zgodnie z zasadą z instrukcji mina zostaje na miejscu i gracz przegrywa już na pierwszym ruchu. Wygrana możliwa jedynie po oflagowaniu wszystkich pól z minami.
- **`laka`** – plansza bez min (`mineCount: 0`). Działa bez specjalnej obsługi: pierwsze odkrycie od razu odkrywa kaskadowo całą planszę i kończy się wygraną.

## 4. Co było najtrudniejsze

Najtrudniejsze było poprawne powiązanie reguły pierwszego bezpiecznego odkrycia z sanityzacją danych — przeliczanie `adjacent` trzeba było robić dopiero po ewentualnej relokacji miny, inaczej liczby na planszy byłyby błędne. Drugim trudnym miejscem był chording z błędną flagą: trzeba było odróżnić przypadek "liczba flag się nie zgadza, więc nic się nie dzieje" od "liczba się zgadza, ale któraś flaga jest źle postawiona i trafiamy na nieoflagowaną minę" — rozwiązałem to, używając tej samej funkcji odkrywającej co przy zwykłym kliknięciu (z wczesnym przerwaniem na pierwszej trafionej minie), żeby nie duplikować logiki kaskady.

## 5. Jakich bibliotek użyłem i po co

Poza Reactem (wymagany przez zadanie) i Vite (bundler startowy z `npm create vite@latest`, szablon `react-ts`) użyłem `sass` – do kompilacji plików SCSS, wymaganych przez ograniczenia technologiczne zamiast CSS-in-JS – oraz `vitest` do testów jednostkowych `board.ts`, bo integruje się bez dodatkowej konfiguracji z Vite. `sass-embedded` - potrzebny aby build przeszedł bez błędów.

## 6. Co zrobiłbym dalej

Gdyby ten kod miał iść na produkcję: dodałbym timer i zapis najlepszych wyników, obsługę klawiatury (dostępność), zapis stanu gry w `localStorage` (żeby przypadkowe odświeżenie strony nie kasowało gry), obsługę klawiatury (Accessibility), animacje odkrywania kaskady oraz możliwość generowania własnych plansz — z zachowaniem tej samej walidacji danych co przy wczytywaniu z pliku. Rozważyłbym też `React.memo` na komponencie `Cell` przy większych planszach, żeby uniknąć przerenderowania całej siatki przy każdej zmianie stanu. Można by również pomyśleć nad walidację pliku z planszami przy starcie aplikacji (np. przez `zod`) zamiast rzutowania typu w `levels.ts`

## 7. Gdzie korzystałem z AI

Całość implementacji, obejmująca logikę, kod, testy, style i README, powstała przy współpracy z GitHub Copilotem w trybie agentowym w VS Code. Copilot wspierał mnie przy pracy nad logiką, komponentami oraz dokumentacją. Każdą wygenerowaną propozycję analizowałem, testowałem (`npm run test`) i ręcznie poprawiałem zgodnie ze specyfikacją. Kod powstawał iteracyjnie, z wykorzystaniem TDD i przeglądem zgodności oraz jakości po każdym etapie.

## Środowisko

- Node.js `v23.7.0`
- npm

Projekt był testowany z użyciem Node.js `v23.7.0`.
