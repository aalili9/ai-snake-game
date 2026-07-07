import { GRID_SIZE } from './constants'
import { samePoint } from './collision'
import type { Point } from './types'

export function createFood(snakeBody: Point[]): Point {
  const emptyCells: Point[] = []

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const point = { x, y }
      if (!snakeBody.some((segment) => samePoint(segment, point))) {
        emptyCells.push(point)
      }
    }
  }

  return emptyCells[Math.floor(Math.random() * emptyCells.length)] ?? { x: 12, y: 12 }
}
