import type { Level } from "./board";

/**
 * Losuje pozycje min dla planszy tak, żeby pierwsze kliknięte pole
 * i (o ile starczy miejsca) jego sąsiedzi były wolne od min.
 * Dzięki temu pierwszy ruch zawsze otwiera kawałek planszy.
 */
export function generateMines(
  level: Pick<Level, "width" | "height" | "mineCount">,
  safeIndex: number,
  random: () => number = Math.random,
): [number, number][] {
  const { width, height } = level;
  const total = width * height;
  const safeX = safeIndex % width;
  const safeY = Math.floor(safeIndex / width);

  const isInSafeZone = (index: number) =>
    Math.abs((index % width) - safeX) <= 1 &&
    Math.abs(Math.floor(index / width) - safeY) <= 1;

  let candidates = Array.from({ length: total }, (_, i) => i).filter(
    (i) => !isInSafeZone(i),
  );
  // Gęsta plansza: chronimy już tylko samo kliknięte pole.
  if (candidates.length < level.mineCount) {
    candidates = Array.from({ length: total }, (_, i) => i).filter(
      (i) => i !== safeIndex,
    );
  }

  const count = Math.min(level.mineCount, candidates.length);
  // Częściowe tasowanie Fishera-Yatesa: pierwsze `count` elementów to wynik.
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(random() * (candidates.length - i));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  return candidates
    .slice(0, count)
    .map((index): [number, number] => [index % width, Math.floor(index / width)]);
}
