import type { Level } from "../../logic/board";
import styles from "./LevelSelector.module.scss";

type Props = {
  levels: Level[];
  currentLevelId: string;
  onSelect: (id: string) => void;
};

export function LevelSelector({ levels, currentLevelId, onSelect }: Props) {
  return (
    <ul className={styles["level-selector"]}>
      {levels.map((level) => {
        const isActive = level.id === currentLevelId;
        const itemClass = isActive
          ? `${styles["level-selector__item"]} ${styles["level-selector__item--active"]}`
          : styles["level-selector__item"];

        return (
          <li key={level.id}>
            <button
              type="button"
              className={itemClass}
              onClick={() => onSelect(level.id)}
            >
              {level.name}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
