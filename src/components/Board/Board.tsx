import type { Board as BoardType } from "../../logic/board";
import { Cell } from "../Cell/Cell";
import styles from "./Board.module.scss";

type Props = {
  board: BoardType;
  onReveal: (index: number) => void;
  onFlag: (index: number) => void;
};

export function Board({ board, onReveal, onFlag }: Props) {
  const gameOver = board.state === "won" || board.state === "lost";

  console.log(board.cells.length);

  return (
    <div
      className={styles.board}
      style={{
        gridTemplateColumns: `repeat(${board.width}, var(--cell-size))`,
      }}
      onContextMenu={(event) => event.preventDefault()}
    >
      {board.cells.map((cell, index) => (
        <Cell
          key={index}
          cell={cell}
          index={index}
          gameOver={gameOver}
          onReveal={onReveal}
          onFlag={onFlag}
        />
      ))}
    </div>
  );
}
