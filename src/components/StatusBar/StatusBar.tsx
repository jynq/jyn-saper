import type { Board } from "../../logic/board";
import styles from "./StatusBar.module.scss";

type Props = {
  board: Board;
  remainingMines: number;
  onRestart: () => void;
};

const messages: Record<Board["state"], string> = {
  idle: "",
  playing: "",
  won: "Wygrana!",
  lost: "Przegrana!",
};

const messageModifiers: Record<Board["state"], string> = {
  idle: "",
  playing: "",
  won: "status-bar__message--won",
  lost: "status-bar__message--lost",
};

export function StatusBar({ board, remainingMines, onRestart }: Props) {
  const message = messages[board.state];
  const messageClass =
    `${styles["status-bar__message"]} ${styles[messageModifiers[board.state]] ?? ""}`.trim();

  return (
    <div className={styles["status-bar"]}>
      <span className={styles["status-bar__mine-count"]}>
        Miny: {remainingMines}
      </span>
      <span className={messageClass}>{message}</span>
      <button
        type="button"
        className={styles["status-bar__restart"]}
        onClick={onRestart}
      >
        Restart
      </button>
    </div>
  );
}
