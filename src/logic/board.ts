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
    adjacent: number
}

export type Board = {
    width: number
    height: number
    cells: Cell[] // row-major: index = y * width + x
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

function recomputeAdjacent(cells: Cell[], width: number, height: number) {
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

function cloneCells(cells: Cell[]): Cell[] {
    return cells.map((cell) => ({ ...cell }));
}

function checkWin(cells: Cell[]): boolean {
    if (cells.every((cell) => cell.mine)) {
        return cells.every((cell) => cell.flagged);
    }
    return cells.every((cell) => cell.mine || cell.revealed);
}

function floodFillReveal(
    cells: Cell[],
    width: number,
    height: number,
    startIndex: number,
): boolean {
    const queue = [startIndex];
    const seen = new Set<number>([startIndex]);
    let hitMine = false;

    for (let head = 0; head < queue.length; head++) {
        const index = queue[head];
        const cell = cells[index];

        if (cell.flagged || cell.revealed) continue;

        cell.revealed = true;

        if (cell.mine) {
            hitMine = true;
            continue;
        }

        if (cell.adjacent === 0) {
            for (const n of neighbors(index, width, height)) {
                if (!seen.has(n) && !cells[n].revealed && !cells[n].flagged) {
                    seen.add(n);
                    queue.push(n);
                }
            }
        }
    }

    return hitMine;
}

function relocateMineIfNeeded(cells: Cell[], clickedIndex: number): void {
    if (!cells[clickedIndex].mine) return;

    for (let i = 0; i < cells.length; i++) {
        if (!cells[i].mine && i !== clickedIndex) {
            cells[clickedIndex].mine = false;
            cells[i].mine = true;
            return;
        }
    }
}

function canChord({ cells, width, height }: Board, index: number): boolean {
    const around = neighbors(index, width, height);
    const flagCount = around.filter((n) => cells[n].flagged).length;

    return (
        flagCount === cells[index].adjacent &&
        around.some((n) => !cells[n].flagged && !cells[n].revealed)
    );
}

function chord(
    cells: Cell[],
    width: number,
    height: number,
    index: number,
): boolean {
    for (const n of neighbors(index, width, height)) {
        if (cells[n].flagged || cells[n].revealed) continue;
        if (floodFillReveal(cells, width, height, n)) return true;
    }
    return false;
}

export function revealCell(board: Board, index: number): Board {
    if (board.state === "won" || board.state === "lost") return board;
    if (board.cells[index].flagged) return board;
    if (board.cells[index].revealed && !canChord(board, index)) return board;

    const cells = cloneCells(board.cells);
    let state: Board["state"] = board.state;

    if (state === "idle") {
        relocateMineIfNeeded(cells, index);
        recomputeAdjacent(cells, board.width, board.height);
        state = "playing";
    }

    const hitMine =
        cells[index].revealed
            ? chord(cells, board.width, board.height, index)
            : floodFillReveal(cells, board.width, board.height, index);

    if (hitMine) {
        state = "lost";
    } else if (checkWin(cells)) {
        state = "won";
    }

    return { ...board, cells, state };
}

export function toggleFlag(board: Board, index: number): Board {
    if (board.state === "won" || board.state === "lost") return board;
    if (board.cells[index].revealed) return board;

    const cells = cloneCells(board.cells);
    cells[index] = { ...cells[index], flagged: !cells[index].flagged };
    const state: Board["state"] = checkWin(cells) ? "won" : board.state;

    return { ...board, cells, state };
}
