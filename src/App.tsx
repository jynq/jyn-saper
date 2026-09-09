import { levels } from "./data/levels";
import { Board } from "./components/Board/Board";
import styles from "./App.module.scss";
import { LevelSelector } from "./components/LevelSelector/LevelSelector";
import { useMinesweeper } from "./hooks/useMinesweeper";

export default function App() {
  const { currentLevel, board, selectLevel, reveal, flag } =
    useMinesweeper(levels);

  return (
    <div className={styles.app}>
      <h1 className={styles.app__title}>Saper</h1>
      <LevelSelector
        currentLevelId={currentLevel.id}
        levels={levels}
        onSelect={selectLevel}
      />
      <Board board={board} onReveal={reveal} onFlag={flag} />
    </div>
  );
}
