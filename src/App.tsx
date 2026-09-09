import { levels } from "./data/levels";
import { Board } from "./components/Board/Board";
import styles from "./App.module.scss";
import { createBoard } from "./logic/board";

export default function App() {
  const board = createBoard(levels[0]);

  return (
    <div className={styles.app}>
      <h1 className={styles.app__title}>Saper</h1>
      <Board board={board} onReveal={() => {}} onFlag={() => {}} />
    </div>
  );
}
