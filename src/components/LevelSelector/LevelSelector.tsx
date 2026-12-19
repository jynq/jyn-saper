import type { GameLevel } from "../../data/levels";
import styles from "./LevelSelector.module.scss";

type Props = {
  levels: GameLevel[];
  currentLevelId: string;
  onSelect: (id: string) => void;
};

export function LevelSelector({ levels, currentLevelId, onSelect }: Props) {
  const groups = [
    { title: "Losowa plansza", items: levels.filter((level) => level.random) },
    { title: "Plansze z pliku", items: levels.filter((level) => !level.random) },
  ].filter((group) => group.items.length > 0);

  return (
    <nav className={styles["level-selector"]} aria-label="Wybór planszy">
      {groups.map((group) => (
        <div key={group.title} className={styles["level-selector__group"]}>
          <h2 className={styles["level-selector__title"]}>{group.title}</h2>
          <ul className={styles["level-selector__list"]}>
            {group.items.map((level) => {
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
                      {level.random ? ` · ${level.mineCount} min` : ""}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
