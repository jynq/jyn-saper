# Saper

[English](README.md) | **Polski**

Saper w przeglądarce zbudowany w React, TypeScript i Vite. Interfejs po polsku i po angielsku.

**Zagraj online:** https://saper.jyn.com.pl

## Funkcje

- gotowe plansze i trzy poziomy losowe (9×9, 16×16, 30×16); pierwsze kliknięcie jest zawsze bezpieczne
- kaskadowe odkrywanie, flagi, odkrywanie sąsiadów, licznik min, czas i rekordy
- motyw jasny i ciemny oraz układ mobilny z przełącznikiem flag

## Sterowanie

| Akcja | Mysz | Klawiatura |
| --- | --- | --- |
| Odkryj | lewy przycisk | `Enter` / spacja |
| Flaga | prawy przycisk | `F` |
| Ruch | – | strzałki |

## Instalacja

Wymaga Node.js 23 lub nowszego.

```bash
git clone https://github.com/jynq/jyn-saper.git
cd jyn-saper
npm install
npm run dev
```

## Testy i build

```bash
npm test
npm run lint
npm run build
```

Plansze są w `src/data/saper-plansze.json`. Push na `main` publikuje grę na GitHub Pages.
