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
  // Region aria-live musi istnieć w DOM zawsze, żeby czytniki ekranu
  // ogłosiły pojawiający się w nim komunikat.
  return (
    <div role="status" aria-live="polite" className={styles["game-result"]}>
      {state === "won" && (
        <div
          className={`${styles["game-result__banner"]} ${styles["game-result__banner--won"]}`}
        >
          <span className={styles["game-result__text"]}>
            <strong>Wygrana!</strong> Czas: {formatTime(elapsedSeconds)}
            {isNewRecord && (
              <span className={styles["game-result__record"]}>
                Nowy rekord!
              </span>
            )}
          </span>
          <button
            type="button"
            className={styles["game-result__button"]}
            onClick={onRestart}
          >
            Zagraj jeszcze raz
          </button>
        </div>
      )}
      {state === "lost" && (
        <div
          className={`${styles["game-result__banner"]} ${styles["game-result__banner--lost"]}`}
        >
          <span className={styles["game-result__text"]}>
            <strong>Boom! Przegrana.</strong> Spróbuj jeszcze raz.
          </span>
          <button
            type="button"
            className={styles["game-result__button"]}
            onClick={onRestart}
          >
            Nowa gra
          </button>
        </div>
      )}
    </div>
  );
}
