import { useState } from "react";
import {
  createBoard,
  revealCell,
  toggleFlag,
  type Board,
  type Level,
} from "../logic/board";

export type UseMinesweeper = {
  board: Board;
  currentLevel: Level;
  flag: (index: number) => void;
  levels: Level[];
  remainingMines: number;
  restart: () => void;
  reveal: (index: number) => void;
  selectLevel: (id: string) => void;
};

export function useMinesweeper(levels: Level[]): UseMinesweeper {
  const [currentLevelId, setCurrentLevelId] = useState(levels[0].id);
  const currentLevel = levels.find((l) => l.id === currentLevelId) ?? levels[0];
  const [board, setBoard] = useState(() => createBoard(currentLevel));
  const validMineCount = board.cells.filter((c) => c.mine).length;
  const flaggedCount = board.cells.filter((c) => c.flagged).length;
  const remainingMines = validMineCount - flaggedCount;

  function selectLevel(id: string) {
    const level = levels.find((level) => level.id === id);
    if (!level) return;
    setCurrentLevelId(id);
    setBoard(createBoard(level));
  }

  function restart() {
    setBoard(createBoard(currentLevel));
  }

  function reveal(index: number) {
    setBoard((board) => revealCell(board, index));
  }

  function flag(index: number) {
    setBoard((board) => toggleFlag(board, index));
  }

  return {
    board,
    currentLevel,
    flag,
    levels,
    remainingMines,
    restart,
    reveal,
    selectLevel,
  };
}
