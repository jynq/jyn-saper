import type { Level } from "./board";

/**
 * Keeps the first clicked cell and, when there is room, its neighbours
 * free of mines, so the first move always opens up part of the board.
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
  // Board too dense for a safe zone: protect only the clicked cell.
  if (candidates.length < level.mineCount) {
    candidates = Array.from({ length: total }, (_, i) => i).filter(
      (i) => i !== safeIndex,
    );
  }

  const count = Math.min(level.mineCount, candidates.length);
  // Partial Fisher-Yates shuffle: the first `count` items are the result.
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(random() * (candidates.length - i));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  return candidates
    .slice(0, count)
    .map((index): [number, number] => [index % width, Math.floor(index / width)]);
}
