import type { Level } from '../logic/board'
import raw from './saper-plansze.json'

type LevelsFile = { levels: Level[] }

/** Poziom gry: plansza z pliku albo losowa (miny losowane przy pierwszym ruchu). */
export type GameLevel = Level & { random?: boolean }

export const randomLevels: GameLevel[] = [
  { id: 'losowa-latwa', name: 'Łatwy', width: 9, height: 9, mineCount: 10, mines: [], random: true },
  { id: 'losowa-srednia', name: 'Średni', width: 16, height: 16, mineCount: 40, mines: [], random: true },
  { id: 'losowa-trudna', name: 'Trudny', width: 30, height: 16, mineCount: 99, mines: [], random: true },
]

export const fileLevels: GameLevel[] = (raw as LevelsFile).levels

export const levels: GameLevel[] = [...randomLevels, ...fileLevels]
