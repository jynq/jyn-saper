import type React from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { Messages } from "../../i18n";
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

function getView(cell: CellType, gameState: Board["state"], text: Messages["cell"]): View {
  const won = gameState === "won";
  const lost = gameState === "lost";

  if (cell.mine && cell.revealed) {
    return { content: "💥", label: text.exploded, modifiers: ["revealed", "exploded"] };
  }
  if (cell.mine && won) {
    return { content: "🚩", label: text.markedMine, modifiers: ["flagged"] };
  }
  if (cell.mine && lost && !cell.flagged) {
    return { content: "💣", label: text.mine, modifiers: ["revealed", "mine"] };
  }
  if (cell.flagged && lost && !cell.mine) {
    return { content: "❌", label: text.wrongFlag, modifiers: ["wrong-flag"] };
  }
  if (cell.flagged) {
    return { content: "🚩", label: text.flag, modifiers: ["flagged"] };
  }
  if (cell.revealed) {
    return cell.adjacent > 0
      ? {
          content: String(cell.adjacent),
          label: text.adjacent(cell.adjacent),
          modifiers: ["revealed", `digit-${cell.adjacent}`],
        }
      : { content: "", label: text.empty, modifiers: ["revealed"] };
  }
  return { content: "", label: text.hidden, modifiers: [] };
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
  const { text } = useLanguage();
  const view = getView(cell, gameState, text.cell);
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
      aria-label={text.cell.label(x + 1, y + 1, view.label)}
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
