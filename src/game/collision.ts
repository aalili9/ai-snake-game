import { GRID_SIZE } from './constants'
import type { Point } from './types'

export function samePoint(a: Point, b: Point) {
  return a.x === b.x && a.y === b.y
}

export function pointKey(point: Point) {
  return `${point.x},${point.y}`
}

export function isOutOfBounds(point: Point) {
  return point.x < 0 || point.x >= GRID_SIZE || point.y < 0 || point.y >= GRID_SIZE
}

export function hitsBody(point: Point, body: Point[], includeTail = true) {
  const checkedBody = includeTail ? body : body.slice(0, -1)
  return checkedBody.some((segment) => samePoint(segment, point))
}
