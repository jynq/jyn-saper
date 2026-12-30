import { useLanguage } from "../../hooks/useLanguage";
import type { Board } from "../../logic/board";
import { formatTime } from "../../utils/formatTime";
import styles from "./StatusBar.module.scss";

type Props = {
  board: Board;
  bestTime: number | null;
  elapsedSeconds: number;
  remainingMines: number;
  onRestart: () => void;
};

const faces: Record<Board["state"], string> = {
  idle: "🙂",
  playing: "🙂",
  won: "😎",
  lost: "😵",
};

export function StatusBar({
  board,
  bestTime,
  elapsedSeconds,
  remainingMines,
  onRestart,
}: Props) {
  const { text } = useLanguage();
  return (
    <div className={styles["status-bar"]}>
      <div className={styles["status-bar__stat"]}>
        <span className={styles["status-bar__label"]}>{text.status.mines}</span>
        <span className={styles["status-bar__value"]} aria-live="polite">
          <span aria-hidden="true">💣</span> {remainingMines}
        </span>
      </div>

      <button
        type="button"
        className={styles["status-bar__restart"]}
        onClick={onRestart}
        title={text.newGame}
        aria-label={text.newGame}
      >
        <span aria-hidden="true">{faces[board.state]}</span>
      </button>

      <div
        className={`${styles["status-bar__stat"]} ${styles["status-bar__stat--right"]}`}
      >
        <span className={styles["status-bar__label"]}>
          {text.status.time}{bestTime !== null ? ` · ${text.status.record(formatTime(bestTime))}` : ""}
        </span>
        <span className={styles["status-bar__value"]}>
          <span aria-hidden="true">⏱️</span> {formatTime(elapsedSeconds)}
        </span>
      </div>
    </div>
  );
}
