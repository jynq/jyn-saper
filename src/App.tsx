import { useState } from "react";
import { version } from "../package.json";
import { levels } from "./data/levels";
import { useLanguage } from "./hooks/useLanguage";
import { useMinesweeper } from "./hooks/useMinesweeper";
import { LevelSelector } from "./components/LevelSelector/LevelSelector";
import { StatusBar } from "./components/StatusBar/StatusBar";
import { Board } from "./components/Board/Board";
import { GameResult } from "./components/GameResult/GameResult";
import { TopBar } from "./components/TopBar/TopBar";
import styles from "./App.module.scss";

const YEAR = new Date().getFullYear();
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
  const { text } = useLanguage();

  return (
    <div className={styles.app}>
      <TopBar />
      <header className={styles.app__header}>
        <h1 className={styles.app__title}>
          <span className={styles.app__icon} aria-hidden="true">
            💣
          </span>
          {text.title}
        </h1>
        <p className={styles.app__subtitle}>
          {text.subtitle}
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
            {flagMode ? text.modeFlag : text.modeReveal}
          </button>
        </div>
      </main>

      <div className={styles.app__help}>
        <span>
          <kbd>{text.help.leftClick}</kbd> {text.help.reveals}
        </span>
        <span>
          <kbd>{text.help.rightClick}</kbd> {text.help.or} <kbd>F</kbd> {text.help.flags}
        </span>
        <span>
          {text.help.chord}
        </span>
        <span>
          <kbd>←↑→↓</kbd> {text.help.arrows}
        </span>
      </div>

      <footer className={styles.app__footer}>
        © {YEAR} Łukasz Filip Jyn. {text.rights} v{version}
      </footer>
    </div>
  );
}
