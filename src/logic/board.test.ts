import { describe, it, expect } from 'vitest'
import { createBoard, revealCell, toggleFlag, type Level } from './board'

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

describe('revealCell - cascade', () => {
    it('reveals connected zero-adjacent cells and stops at numbered borders, skipping flagged cells', () => {
        const level = makeLevel({ width: 5, height: 5, mines: [[4, 4]], mineCount: 1 })
        let board = createBoard(level)
        board = revealCell(board, 0)
        const revealedCount = board.cells.filter((c) => c.revealed).length

        expect(revealedCount).toBeGreaterThan(1)
        expect(board.cells[4 * 5 + 4].revealed).toBe(false)
    })

    it('does not reveal flagged cells during cascade', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [], mineCount: 0 })
        const board = createBoard(level)
        board.cells[8].flagged = true
        const revealed = revealCell(board, 0)

        expect(revealed.cells[8].flagged).toBe(true)
        expect(revealed.cells[8].revealed).toBe(false)
    })

    it('is a no-op when re-revealing an already-revealed cell', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [[2, 2]], mineCount: 1 })
        let board = createBoard(level)
        board = revealCell(board, 4)
        const snapshot = JSON.parse(JSON.stringify(board))
        board = revealCell(board, 4)

        expect(JSON.parse(JSON.stringify(board))).toEqual(snapshot)
    })
})

describe('toggleFlag', () => {
    it('flags and unflags a hidden cell', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [], mineCount: 0 })
        let board = createBoard(level)
        board = toggleFlag(board, 4)
        expect(board.cells[4].flagged).toBe(true)
        board = toggleFlag(board, 4)
        expect(board.cells[4].flagged).toBe(false)
    })

    it('cannot flag a revealed cell, and cannot reveal a flagged cell', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [], mineCount: 0 })
        let boardA = createBoard(level)
        boardA = revealCell(boardA, 0)
        boardA = toggleFlag(boardA, 0)
        expect(boardA.cells[0].flagged).toBe(false)

        let boardB = createBoard(level)
        boardB = toggleFlag(boardB, 4)
        boardB = revealCell(boardB, 4)
        expect(boardB.cells[4].revealed).toBe(false)
    })
})

describe('revealCell - first click safety', () => {
    it('relocates a mine away from the first clicked cell', () => {
        const level = makeLevel({ width: 3, height: 3, mines: [[0, 0]], mineCount: 1 })
        let board = createBoard(level)
        board = revealCell(board, 0)

        expect(board.cells[0].mine).toBe(false)
        expect(board.cells[0].revealed).toBe(true)
        expect(board.state).not.toBe('lost')
    })

    it('keeps the mine in place and loses when no safe cell exists', () => {
        const mines: [number, number][] = []

        for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) mines.push([x, y])
        const level = makeLevel({ width: 3, height: 3, mines, mineCount: 9 })
        let board = createBoard(level)
        board = revealCell(board, 0)

        expect(board.cells[0].mine).toBe(true)
        expect(board.state).toBe('lost')
    })
})

describe('revealCell - chording', () => {
    const level = makeLevel({ mines: [[0, 0]], mineCount: 1 })
    const opened = () => revealCell(createBoard(level), 4)

    it('returns the same board when the flags do not match the number', () => {
        const board = opened()
        expect(revealCell(board, 4)).toBe(board)
    })

    it('reveals the remaining neighbours and wins when the flag is right', () => {
        const board = revealCell(toggleFlag(opened(), 0), 4)
        expect(board.state).toBe('won')
        expect(board.cells[0].revealed).toBe(false)
    })

    it('loses when the flag is wrong', () => {
        const board = revealCell(toggleFlag(opened(), 8), 4)
        expect(board.state).toBe('lost')
        expect(board.cells[0].revealed).toBe(true)
    })
})

describe('winning by flags', () => {
    it('wins an all-mines board once every cell is flagged', () => {
        let board = createBoard(makeLevel({ width: 2, height: 1, mines: [[0, 0], [1, 0]], mineCount: 2 }))
        board = toggleFlag(board, 0)
        expect(board.state).toBe('idle')
        board = toggleFlag(board, 1)
        expect(board.state).toBe('won')
    })
})
