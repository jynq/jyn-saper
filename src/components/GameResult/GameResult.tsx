import { useLanguage } from "../../hooks/useLanguage";
import type { Board } from "../../logic/board";
import { formatTime } from "../../utils/formatTime";
import styles from "./GameResult.module.scss";

type Props = {
  state: Board["state"];
  elapsedSeconds: number;
  isNewRecord: boolean;
  onRestart: () => void;
};

export function GameResult({
  state,
  elapsedSeconds,
  isNewRecord,
  onRestart,
}: Props) {
  const { text } = useLanguage();
  return (
    <div role="status" aria-live="polite" className={styles["game-result"]}>
      {state === "won" && (
        <div
          className={`${styles["game-result__banner"]} ${styles["game-result__banner--won"]}`}
        >
          <span className={styles["game-result__text"]}>
            <strong>{text.result.won}</strong> {text.result.time(formatTime(elapsedSeconds))}
            {isNewRecord && (
              <span className={styles["game-result__record"]}>
                {text.result.record}
              </span>
            )}
          </span>
          <button
            type="button"
            className={styles["game-result__button"]}
            onClick={onRestart}
          >
            {text.result.playAgain}
          </button>
        </div>
      )}
      {state === "lost" && (
        <div
          className={`${styles["game-result__banner"]} ${styles["game-result__banner--lost"]}`}
        >
          <span className={styles["game-result__text"]}>
            <strong>{text.result.lost}</strong> {text.result.tryAgain}
          </span>
          <button
            type="button"
            className={styles["game-result__button"]}
            onClick={onRestart}
          >
            {text.newGame}
          </button>
        </div>
      )}
    </div>
  );
}
