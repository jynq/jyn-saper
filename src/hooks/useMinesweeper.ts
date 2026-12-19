import { useEffect, useState } from "react";
import {
  createBoard,
  revealCell,
  toggleFlag,
  type Board,
} from "../logic/board";
import { generateMines } from "../logic/random";
import type { GameLevel } from "../data/levels";

export type UseMinesweeper = {
  board: Board;
  bestTime: number | null;
  currentLevel: GameLevel;
  elapsedSeconds: number;
  flag: (index: number) => void;
  isNewRecord: boolean;
  remainingMines: number;
  restart: () => void;
  reveal: (index: number) => void;
  selectLevel: (id: string) => void;
};

const BEST_TIMES_KEY = "saper:best-times";

type BestTimes = Record<string, number>;

function readBestTimes(): BestTimes {
  try {
    const raw = localStorage.getItem(BEST_TIMES_KEY);
    return raw ? (JSON.parse(raw) as BestTimes) : {};
  } catch {
    return {};
  }
}

function writeBestTimes(times: BestTimes) {
  try {
    localStorage.setItem(BEST_TIMES_KEY, JSON.stringify(times));
  } catch {
    // Brak dostępu do localStorage (np. tryb prywatny) nie może psuć gry.
  }
}

function isFinished(board: Board) {
  return board.state === "won" || board.state === "lost";
}

export function useMinesweeper(levels: GameLevel[]): UseMinesweeper {
  const [currentLevelId, setCurrentLevelId] = useState(levels[0].id);
  const currentLevel = levels.find((l) => l.id === currentLevelId) ?? levels[0];
  const [board, setBoard] = useState(() => createBoard(currentLevel));
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [bestTimes, setBestTimes] = useState<BestTimes>(readBestTimes);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const validMineCount = board.cells.filter((c) => c.mine).length;
  const flaggedCount = board.cells.filter((c) => c.flagged).length;
  // Na losowej planszy miny powstają dopiero przy pierwszym ruchu,
  // więc do tego czasu licznik pokazuje deklarowaną liczbę min.
  const mineTotal =
    currentLevel.random && board.state === "idle"
      ? currentLevel.mineCount
      : validMineCount;
  const remainingMines = mineTotal - flaggedCount;

  const elapsedSeconds =
    startedAt === null
      ? 0
      : Math.max(0, Math.floor(((finishedAt ?? now) - startedAt) / 1000));

  useEffect(() => {
    if (board.state !== "playing") return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [board.state]);

  function resetTimer() {
    setStartedAt(null);
    setFinishedAt(null);
    setIsNewRecord(false);
  }

  // Wspólna obsługa przejścia planszy do nowego stanu: start i stop
  // zegara oraz zapis rekordu po wygranej.
  function applyMove(next: Board) {
    if (next === board) return;
    const time = Date.now();
    // Zegar rusza dopiero przy pierwszym odkryciu (flagowanie go nie startuje),
    // chyba że gra kończy się samymi flagami.
    const start = startedAt ?? (next.state === "idle" ? null : time);

    if (startedAt === null && start !== null) setStartedAt(start);
    setBoard(next);

    if (isFinished(next)) {
      setFinishedAt(time);
      setNow(time);

      if (next.state === "won") {
        const seconds = Math.floor((time - (start ?? time)) / 1000);
        const previous = bestTimes[currentLevel.id];
        if (previous === undefined || seconds < previous) {
          const updated = { ...bestTimes, [currentLevel.id]: seconds };
          setBestTimes(updated);
          writeBestTimes(updated);
          setIsNewRecord(true);
        }
      }
    }
  }

  function selectLevel(id: string) {
    const level = levels.find((level) => level.id === id);
    if (!level) return;
    setCurrentLevelId(id);
    setBoard(createBoard(level));
    resetTimer();
  }

  function restart() {
    setBoard(createBoard(currentLevel));
    resetTimer();
  }

  function reveal(index: number) {
    let current = board;
    if (currentLevel.random && board.state === "idle") {
      // Losujemy miny z pominięciem klikniętego pola i jego sąsiadów,
      // zachowując flagi postawione przed pierwszym odkryciem.
      const generated = createBoard({
        ...currentLevel,
        mines: generateMines(currentLevel, index),
      });
      current = {
        ...generated,
        cells: generated.cells.map((cell, i) => ({
          ...cell,
          flagged: board.cells[i].flagged,
        })),
      };
    }
    applyMove(revealCell(current, index));
  }

  function flag(index: number) {
    applyMove(toggleFlag(board, index));
  }

  return {
    board,
    bestTime: bestTimes[currentLevel.id] ?? null,
    currentLevel,
    elapsedSeconds,
    flag,
    isNewRecord,
    remainingMines,
    restart,
    reveal,
    selectLevel,
  };
}
