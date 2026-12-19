import type { Level } from "../../logic/board";
import styles from "./LevelSelector.module.scss";

type Props = {
  levels: Level[];
  currentLevelId: string;
  onSelect: (id: string) => void;
};

export function LevelSelector({ levels, currentLevelId, onSelect }: Props) {
  return (
    <nav className={styles["level-selector"]} aria-label="Wybór planszy">
      <ul className={styles["level-selector__list"]}>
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
                aria-pressed={isActive}
                onClick={() => onSelect(level.id)}
              >
                <span className={styles["level-selector__name"]}>
                  {level.name}
                </span>
                <span className={styles["level-selector__size"]}>
                  {level.width}×{level.height}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
