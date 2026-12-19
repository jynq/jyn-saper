import { describe, expect, it } from "vitest";
import { generateMines } from "./random";
import { createBoard, revealCell } from "./board";

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

describe("generateMines", () => {
  it("places exactly mineCount unique mines inside the board", () => {
    const level = { width: 16, height: 16, mineCount: 40 };
    const mines = generateMines(level, 0, seeded(1));
    const keys = new Set(mines.map(([x, y]) => `${x},${y}`));

    expect(mines).toHaveLength(40);
    expect(keys.size).toBe(40);
    for (const [x, y] of mines) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(16);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThan(16);
    }
  });

  it("keeps the first clicked cell and its neighbours free of mines", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const level = { width: 9, height: 9, mineCount: 10 };
      const safeIndex = 4 * 9 + 4;
      const mines = generateMines(level, safeIndex, seeded(seed));

      for (const [x, y] of mines) {
        expect(Math.abs(x - 4) > 1 || Math.abs(y - 4) > 1).toBe(true);
      }

      const board = createBoard({ id: "t", name: "t", ...level, mines });
      expect(revealCell(board, safeIndex).cells[safeIndex].adjacent).toBe(0);
    }
  });

  it("falls back to protecting only the clicked cell on a crowded board", () => {
    const level = { width: 3, height: 3, mineCount: 8 };
    const mines = generateMines(level, 4, seeded(7));

    expect(mines).toHaveLength(8);
    expect(mines.some(([x, y]) => x === 1 && y === 1)).toBe(false);
  });
});
