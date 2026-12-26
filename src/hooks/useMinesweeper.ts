import { useEffect, useState } from "react";
import {
  createBoard,
  revealCell,
  toggleFlag,
  type Board,
} from "../logic/board";
import { generateMines } from "../logic/random";
import type { GameLevel } from "../data/levels";
import {
  readBestTimes,
  writeBestTimes,
  type BestTimes,
} from "../utils/bestTimes";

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

function secondsBetween(start: number, end: number) {
  return Math.max(0, Math.floor((end - start) / 1000));
}

export function useMinesweeper(levels: GameLevel[]): UseMinesweeper {
  const [currentLevelId, setCurrentLevelId] = useState(levels[0].id);
  const currentLevel = levels.find((l) => l.id === currentLevelId) ?? levels[0];
  const [board, setBoard] = useState(() => createBoard(currentLevel));
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [bestTimes, setBestTimes] = useState<BestTimes>(readBestTimes);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const validMineCount = board.cells.filter((c) => c.mine).length;
  const flaggedCount = board.cells.filter((c) => c.flagged).length;
  // Random boards get their mines on the first reveal, so until then
  // the counter shows the declared mine count.
  const mineTotal =
    currentLevel.random && board.state === "idle"
      ? currentLevel.mineCount
      : validMineCount;
  const remainingMines =
    board.state === "won" ? 0 : mineTotal - flaggedCount;

  useEffect(() => {
    if (board.state !== "playing" || startedAt === null) return;
    const id = window.setInterval(
      () => setElapsedSeconds(secondsBetween(startedAt, Date.now())),
      250,
    );
    return () => window.clearInterval(id);
  }, [board.state, startedAt]);

  function resetTimer() {
    setStartedAt(null);
    setElapsedSeconds(0);
    setIsNewRecord(false);
  }

  function applyMove(next: Board) {
    if (next === board) return;
    const time = Date.now();
    // Flagging alone doesn't start the timer, unless the game is won by flags alone.
    const start = startedAt ?? (next.state === "idle" ? null : time);

    if (startedAt === null && start !== null) setStartedAt(start);
    setBoard(next);

    if (next.state !== "won" && next.state !== "lost") return;
    const seconds = secondsBetween(start ?? time, time);
    setElapsedSeconds(seconds);

    if (next.state === "won") {
      // Read again so records saved in another tab are not overwritten.
      const saved = { ...bestTimes, ...readBestTimes() };
      const previous = saved[currentLevel.id];
      const isRecord = previous === undefined || seconds < previous;
      const updated = isRecord
        ? { ...saved, [currentLevel.id]: seconds }
        : saved;
      if (isRecord) writeBestTimes(updated);
      setBestTimes(updated);
      setIsNewRecord(isRecord);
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
    if (board.cells[index].flagged) return;

    let current = board;
    if (currentLevel.random && board.state === "idle") {
      // Keep flags placed before the first reveal.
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
