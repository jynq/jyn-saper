import { describe, it, expect } from 'vitest'
import { createBoard, type Level } from './board'

function makeLevel(overrides: Partial<Level>): Level {
    return {
        id: 'test',
        name: 'Test',
        width: 3,
        height: 3,
        mineCount: 0,
        mines: [],
        ...overrides,
    }
}

describe('createBoard', () => {
    it('dedupes duplicate mine coordinates', () => {
        const level = makeLevel({ mines: [[0, 0], [0, 0]], mineCount: 2 })
        const board = createBoard(level)

        expect(board.cells.filter((c) => c.mine).length).toBe(1)
    })

    it('drops mines placed outside the board bounds', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [[5, 5], [1, 1]], mineCount: 2 })
        const board = createBoard(level)

        expect(board.cells.filter(({ mine }) => mine).length).toBe(1)
        expect(board.cells[1 * 3 + 1].mine).toBe(true)
    })

    it('computes adjacent mine counts for non-mine cells', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [[2, 2]], mineCount: 1 })
        const board = createBoard(level)

        expect(board.cells[4].adjacent).toBe(1)
        expect(board.cells[0].adjacent).toBe(0)
    })
})
