# Saper

**English** | [Polski](README.pl.md)

Minesweeper in the browser, built with React, TypeScript and Vite. Polish and English interface.

**Play online:** https://saper.jyn.com.pl

## Features

- Predefined boards and three random levels (9×9, 16×16, 30×16); the first click is always safe
- Cascading reveal, flags, chording, mine counter, timer and best times
- Light and dark theme and a mobile layout with a flag toggle

## Controls

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Reveal | left click | `Enter` / space |
| Flag | right click | `F` |
| Move | – | arrow keys |

## Installation

Requires Node.js 23 or newer.

```bash
git clone https://github.com/jynq/jyn-saper.git
cd jyn-saper
npm install
npm run dev
```

## Checks and build

```bash
npm test
npm run lint
npm run build
```

Boards are in `src/data/saper-plansze.json`. Pushes to `main` are published to GitHub Pages.
