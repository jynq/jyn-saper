import type React from "react";
import type { Cell as CellType } from "../../logic/board";
import styles from "./Cell.module.scss";

type Props = {
  cell: CellType;
  index: number;
  gameOver: boolean;
  onReveal: (index: number) => void;
  onFlag: (index: number) => void;
};

export function Cell({ cell, index, gameOver, onReveal, onFlag }: Props) {
  const showMine = cell.mine && (cell.revealed || gameOver);
  const digitClass =
    cell.revealed && !cell.mine && cell.adjacent > 0
      ? styles[`cell--digit-${cell.adjacent}`]
      : "";
  const className = [
    styles.cell,
    cell.revealed ? styles["cell--revealed"] : "",
    cell.flagged ? styles["cell--flagged"] : "",
    showMine ? styles["cell--mine"] : "",
    digitClass,
  ]
    .filter(Boolean)
    .join(" ");

  function handleContextMenu(event: React.MouseEvent): void {
    event.preventDefault();
    onFlag(index);
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => onReveal(index)}
      onContextMenu={handleContextMenu}
      disabled={gameOver}
    >
      {showMine ? "💣" : ""}
      {!showMine && cell.revealed && cell.adjacent > 0 ? cell.adjacent : ""}
      {!showMine && !cell.revealed && cell.flagged ? "🚩" : ""}
    </button>
  );
}
