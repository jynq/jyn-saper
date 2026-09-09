import { levels } from "./data/levels";
import { useMinesweeper } from "./hooks/useMinesweeper";
import { LevelSelector } from "./components/LevelSelector/LevelSelector";
import { StatusBar } from "./components/StatusBar/StatusBar";
import { Board } from "./components/Board/Board";
import styles from "./App.module.scss";

export default function App() {
  const {
    currentLevel,
    board,
    selectLevel,
    restart,
    reveal,
    flag,
    remainingMines,
  } = useMinesweeper(levels);

  return (
    <div className={styles.app}>
      <h1 className={styles.app__title}>Saper</h1>
      <LevelSelector
        currentLevelId={currentLevel.id}
        levels={levels}
        onSelect={selectLevel}
      />
      <StatusBar
        board={board}
        onRestart={restart}
        remainingMines={remainingMines}
      />
      <Board board={board} onReveal={reveal} onFlag={flag} />
    </div>
  );
}
