import type { Level } from '../logic/board'
import raw from './saper-plansze.json'

type LevelsFile = { levels: Level[] }

export const levels: Level[] = (raw as LevelsFile).levels
