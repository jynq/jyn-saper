import { useState } from "react";
import { levels } from "./data/levels";
import { useMinesweeper } from "./hooks/useMinesweeper";
import { LevelSelector } from "./components/LevelSelector/LevelSelector";
import { StatusBar } from "./components/StatusBar/StatusBar";
import { Board } from "./components/Board/Board";
import { GameResult } from "./components/GameResult/GameResult";
import styles from "./App.module.scss";

export default function App() {
  const {
    bestTime,
    board,
    currentLevel,
    elapsedSeconds,
    flag,
    isNewRecord,
    remainingMines,
    restart,
    reveal,
    selectLevel,
  } = useMinesweeper(levels);
  const [flagMode, setFlagMode] = useState(false);

  return (
    <div className={styles.app}>
      <a
        className={styles.app__brand}
        href="https://jyn.com.pl"
        aria-label="JYN, strona główna autora"
      >
        <span>&lt;</span>JYN<span>/&gt;</span>
      </a>
      <header className={styles.app__header}>
        <h1 className={styles.app__title}>
          <span className={styles.app__icon} aria-hidden="true">
            💣
          </span>
          Saper
        </h1>
        <p className={styles.app__subtitle}>
          Odkryj wszystkie bezpieczne pola i nie trafiaj na minę.
        </p>
      </header>

      <main className={styles.app__card}>
        <LevelSelector
          currentLevelId={currentLevel.id}
          levels={levels}
          onSelect={selectLevel}
        />
        <StatusBar
          board={board}
          bestTime={bestTime}
          elapsedSeconds={elapsedSeconds}
          onRestart={restart}
          remainingMines={remainingMines}
        />
        <div className={styles["app__board-wrap"]}>
          <Board
            board={board}
            flagMode={flagMode}
            onReveal={reveal}
            onFlag={flag}
          />
        </div>
        <GameResult
          state={board.state}
          elapsedSeconds={elapsedSeconds}
          isNewRecord={isNewRecord}
          onRestart={restart}
        />
        <div className={styles.app__controls}>
          <button
            type="button"
            className={`${styles["app__mode-toggle"]} ${flagMode ? styles["app__mode-toggle--active"] : ""}`}
            aria-pressed={flagMode}
            onClick={() => setFlagMode((mode) => !mode)}
          >
            <span aria-hidden="true">{flagMode ? "🚩" : "⛏️"}</span>
            {flagMode ? "Tryb: stawianie flag" : "Tryb: odkrywanie"}
          </button>
        </div>
      </main>

      <footer className={styles.app__help}>
        <span>
          <kbd>Lewy klik</kbd> odkrywa pole
        </span>
        <span>
          <kbd>Prawy klik</kbd> lub <kbd>F</kbd> stawia flagę
        </span>
        <span>
          Klik w cyfrę odkrywa sąsiadów, gdy flagi się zgadzają
        </span>
        <span>
          <kbd>←↑→↓</kbd> poruszanie po planszy
        </span>
      </footer>
    </div>
  );
}
