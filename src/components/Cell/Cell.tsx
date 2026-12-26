import type React from "react";
import type { Board, Cell as CellType } from "../../logic/board";
import styles from "./Cell.module.scss";

type Props = {
  cell: CellType;
  index: number;
  x: number;
  y: number;
  gameState: Board["state"];
  isTabStop: boolean;
  onPrimary: (index: number) => void;
  onFlag: (index: number) => void;
  onFocus: (index: number) => void;
};

type View = {
  content: string;
  label: string;
  modifiers: string[];
};

function getView(cell: CellType, gameState: Board["state"]): View {
  const won = gameState === "won";
  const lost = gameState === "lost";

  // Only the mine the player stepped on is marked as revealed.
  if (cell.mine && cell.revealed) {
    return { content: "💥", label: "mina, wybuch", modifiers: ["revealed", "exploded"] };
  }
  if (cell.mine && won) {
    return { content: "🚩", label: "mina oznaczona", modifiers: ["flagged"] };
  }
  if (cell.mine && lost && !cell.flagged) {
    return { content: "💣", label: "mina", modifiers: ["revealed", "mine"] };
  }
  if (cell.flagged && lost && !cell.mine) {
    return { content: "❌", label: "błędna flaga", modifiers: ["wrong-flag"] };
  }
  if (cell.flagged) {
    return { content: "🚩", label: "flaga", modifiers: ["flagged"] };
  }
  if (cell.revealed) {
    return cell.adjacent > 0
      ? {
          content: String(cell.adjacent),
          label: `${cell.adjacent} ${cell.adjacent === 1 ? "mina" : cell.adjacent < 5 ? "miny" : "min"} obok`,
          modifiers: ["revealed", `digit-${cell.adjacent}`],
        }
      : { content: "", label: "puste", modifiers: ["revealed"] };
  }
  return { content: "", label: "zakryte", modifiers: [] };
}

export function Cell({
  cell,
  index,
  x,
  y,
  gameState,
  isTabStop,
  onPrimary,
  onFlag,
  onFocus,
}: Props) {
  const gameOver = gameState === "won" || gameState === "lost";
  const view = getView(cell, gameState);
  const className = [
    styles.cell,
    ...view.modifiers.map((modifier) => styles[`cell--${modifier}`]),
  ]
    .filter(Boolean)
    .join(" ");

  function handleContextMenu(event: React.MouseEvent) {
    event.preventDefault();
    onFlag(index);
  }

  return (
    <button
      type="button"
      className={className}
      data-index={index}
      aria-label={`Pole ${x + 1}, ${y + 1}: ${view.label}`}
      onClick={() => onPrimary(index)}
      onContextMenu={handleContextMenu}
      onFocus={() => onFocus(index)}
      tabIndex={isTabStop ? 0 : -1}
      aria-disabled={gameOver}
    >
      {view.content}
    </button>
  );
}
