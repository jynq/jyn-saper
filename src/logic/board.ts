export type Level = {
    id: string
    name: string
    width: number
    height: number
    mineCount: number
    mines: [number, number][] // [x, y]
}

export type Cell = {
    mine: boolean
    revealed: boolean
    flagged: boolean
    adjacent: number // liczba min w 8 sąsiednich polach
}

export type Board = {
    width: number
    height: number
    cells: Cell[] // wiersz po wierszu; indeks pola = y * width + x
    state: 'idle' | 'playing' | 'won' | 'lost'
}

function toIndex(x: number, y: number, width: number): number {
    return y * width + x;
}

function sanitizeMineIndexes(level: Level): Set<number> {
    const valid = new Set<number>();
    for (const [x, y] of level.mines) {
        if (x < 0 || x >= level.width || y < 0 || y >= level.height) continue;
        valid.add(toIndex(x, y, level.width));
    }
    return valid;
}

function neighbors(index: number, width: number, height: number): number[] {
    const x = index % width;
    const y = Math.floor(index / width);
    const result: number[] = [];

    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;

            const nx = x + dx;
            const ny = y + dy;

            if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;

            result.push(toIndex(nx, ny, width));
        }
    }

    return result;
}

function recomputeAdjacent(cells: Cell[], width: number, height: number): void {
    for (let i = 0; i < cells.length; i++) {
        if (cells[i].mine) {
            cells[i].adjacent = 0;
            continue;
        }
        let count = 0;

        for (const n of neighbors(i, width, height)) {
            if (cells[n].mine) count++;
        }
        cells[i].adjacent = count;
    }
}


export function createBoard(level: Level): Board {
    const mineIndexes = sanitizeMineIndexes(level);
    const total = level.width * level.height;
    const cells: Cell[] = [];

    for (let i = 0; i < total; i++) {
        cells.push({
            mine: mineIndexes.has(i),
            revealed: false,
            flagged: false,
            adjacent: 0,
        });
    }
    recomputeAdjacent(cells, level.width, level.height);

    return { width: level.width, height: level.height, cells, state: "idle" };
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function revealCell(board: Board, index: number): Board { return board }

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function toggleFlag(board: Board, index: number): Board { return board }

