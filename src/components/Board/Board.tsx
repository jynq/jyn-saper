import { useState } from "react";
import type React from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { Board as BoardType } from "../../logic/board";
import { Cell } from "../Cell/Cell";
import styles from "./Board.module.scss";

type Props = {
  board: BoardType;
  flagMode: boolean;
  onReveal: (index: number) => void;
  onFlag: (index: number) => void;
};

const arrowOffsets: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

export function Board({ board, flagMode, onReveal, onFlag }: Props) {
  const { text } = useLanguage();
  const { state, width, height } = board;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabStop = activeIndex < board.cells.length ? activeIndex : 0;

  function handlePrimary(index: number) {
    if (flagMode && !board.cells[index].revealed) onFlag(index);
    else onReveal(index);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const target = event.target as HTMLElement;
    const index = Number(target.dataset.index);
    if (Number.isNaN(index)) return;

    if (event.key === "f" || event.key === "F") {
      event.preventDefault();
      onFlag(index);
      return;
    }

    const offset = arrowOffsets[event.key];
    if (!offset) return;
    event.preventDefault();

    const x = Math.min(width - 1, Math.max(0, (index % width) + offset[0]));
    const y = Math.min(
      height - 1,
      Math.max(0, Math.floor(index / width) + offset[1]),
    );
    event.currentTarget
      .querySelector<HTMLButtonElement>(`[data-index="${y * width + x}"]`)
      ?.focus();
  }

  return (
    <div
      className={`${styles.board} ${styles[`board--${state}`] ?? ""}`}
      style={{ "--cols": width, "--rows": height } as React.CSSProperties}
      role="group"
      aria-label={text.board(width, height)}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={handleKeyDown}
    >
      {board.cells.map((cell, index) => (
        <Cell
          key={index}
          cell={cell}
          index={index}
          x={index % width}
          y={Math.floor(index / width)}
          gameState={state}
          isTabStop={index === tabStop}
          onPrimary={handlePrimary}
          onFlag={onFlag}
          onFocus={setActiveIndex}
        />
      ))}
    </div>
  );
}
