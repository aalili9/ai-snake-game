import type { Difficulty, Direction } from './types'

export const GRID_SIZE = 24
export const CELL_SIZE = 22
export const CANVAS_SIZE = GRID_SIZE * CELL_SIZE
export const SCORE_PER_FOOD = 10
export const HIGH_SCORE_KEY = 'snake-ai-high-score'

export const DIFFICULTY_SPEED: Record<Difficulty, number> = {
  easy: 180,
  normal: 135,
  hard: 95,
}

export const MIN_TICK_MS = 65

export const DIRECTIONS: Record<Direction, { x: number; y: number }> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
}

export const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
}
