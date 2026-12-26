# Saper

Minesweeper in the browser, built with React 19 and TypeScript (Vite, SCSS modules). The game's interface is in Polish.

**Play online:** https://jynq.github.io/jyn-saper/

## Getting started

Requires Node.js (tested on `v23.7.0`).

```bash
npm install
npm run dev      # dev server, by default at http://localhost:5173
npm run test     # tests (vitest)
npm run lint     # ESLint
npm run build    # type check and production build
```

## Features

- **Boards:** predefined boards from `src/data/saper-plansze.json` plus three random levels: Easy / Łatwy (9×9, 10 mines), Medium / Średni (16×16, 40 mines) and Hard / Trudny (30×16, 99 mines).
- **Safe start:** the first click never hits a mine. On random boards, mines are placed only after the first move, skipping the clicked cell and its neighbours.
- **Gameplay:** cascading reveal of empty cells, flags, revealing neighbours by clicking a number (chording), a mine counter, a timer and a best time for each board saved in `localStorage`.
- **Game over:** a win or loss message with a "Play again" button; after a loss, all mines are shown, along with the mine that exploded and any wrongly placed flags.
- **Look and feel:** dark mode (follows system settings), mobile-friendly layout, animations disabled with `prefers-reduced-motion`.

## Controls

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Reveal a cell | left click | `Enter` / space |
| Place / remove a flag | right click | `F` |
| Move around the board | – | arrow keys |

On touch screens, turn on flag mode with the toggle below the board to place flags.

## Project structure

```
src/
  logic/board.ts           board logic (pure functions: creating, revealing, flagging)
  logic/random.ts          mine placement for random levels
  data/levels.ts           list of levels (from the JSON file and random ones)
  hooks/useMinesweeper.ts  game state, timer, best times
  components/              Board, Cell, StatusBar, LevelSelector, GameResult
  styles/_variables.scss   shared variables (colours, spacing, dark theme)
```

## Board data

Loading levels from JSON tolerates errors in the data: duplicate mines are merged, mines outside the board are skipped, and the mine counter uses the actual mines on the board rather than the declared `mineCount`.

## Deployment

`.github/workflows/deploy.yml` runs lint, tests and build on every pull request and push to `main`. Pushes to `main` also publish the `dist` folder to GitHub Pages. The workflow can also be started by hand from the Actions tab.
