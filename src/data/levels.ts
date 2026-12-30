import type { Level } from '../logic/board'
import raw from './saper-plansze.json'

type LevelsFile = { levels: Level[] }

export type GameLevel = Level & { random?: boolean }

export const randomLevels: GameLevel[] = [
  { id: 'losowa-latwa', name: 'Easy', width: 9, height: 9, mineCount: 10, mines: [], random: true },
  { id: 'losowa-srednia', name: 'Medium', width: 16, height: 16, mineCount: 40, mines: [], random: true },
  { id: 'losowa-trudna', name: 'Hard', width: 30, height: 16, mineCount: 99, mines: [], random: true },
]

export const fileLevels: GameLevel[] = (raw as LevelsFile).levels

export const levels: GameLevel[] = [...randomLevels, ...fileLevels]
