import { DIRECTIONS, GRID_SIZE, OPPOSITE_DIRECTION } from './constants'
import { hitsBody, isOutOfBounds, pointKey, samePoint } from './collision'
import type { AiDecision, Direction, GameState, Point } from './types'

function directionFrom(from: Point, to: Point): Direction {
  if (to.x > from.x) return 'RIGHT'
  if (to.x < from.x) return 'LEFT'
  if (to.y > from.y) return 'DOWN'
  return 'UP'
}

function legalDirections(state: GameState) {
  return (Object.keys(DIRECTIONS) as Direction[]).filter((direction) => direction !== OPPOSITE_DIRECTION[state.snake.direction])
}

function movePoint(point: Point, direction: Direction): Point {
  const delta = DIRECTIONS[direction]
  return { x: point.x + delta.x, y: point.y + delta.y }
}

function isSafeMove(state: GameState, direction: Direction) {
  const nextHead = movePoint(state.snake.body[0], direction)
  const willEat = samePoint(nextHead, state.food.position)
  const bodyForCollision = willEat ? state.snake.body : state.snake.body.slice(0, -1)
  return !isOutOfBounds(nextHead) && !hitsBody(nextHead, bodyForCollision)
}

function bfs(start: Point, target: Point, blocked: Set<string>) {
  const queue: Point[][] = [[start]]
  const visited = new Set([pointKey(start)])

  while (queue.length > 0) {
    const path = queue.shift()!
    const current = path[path.length - 1]
    if (samePoint(current, target)) return path

    for (const delta of Object.values(DIRECTIONS)) {
      const next = { x: current.x + delta.x, y: current.y + delta.y }
      const key = pointKey(next)
      if (next.x < 0 || next.x >= GRID_SIZE || next.y < 0 || next.y >= GRID_SIZE) continue
      if (blocked.has(key) && !samePoint(next, target)) continue
      if (visited.has(key)) continue
      visited.add(key)
      queue.push([...path, next])
    }
  }

  return null
}

function freeSpaceAfterMove(state: GameState, direction: Direction) {
  const start = movePoint(state.snake.body[0], direction)
  const blocked = new Set(state.snake.body.slice(0, -1).map(pointKey))
  const queue = [start]
  const visited = new Set<string>()

  while (queue.length > 0) {
    const current = queue.shift()!
    const key = pointKey(current)
    if (visited.has(key) || blocked.has(key) || isOutOfBounds(current)) continue
    visited.add(key)
    for (const delta of Object.values(DIRECTIONS)) {
      queue.push({ x: current.x + delta.x, y: current.y + delta.y })
    }
  }

  return visited.size
}

export function decideNextDirection(state: GameState): AiDecision {
  const safeMoves = legalDirections(state).filter((direction) => isSafeMove(state, direction))
  const blocked = new Set(state.snake.body.slice(0, -1).map(pointKey))
  const path = bfs(state.snake.body[0], state.food.position, blocked)

  if (path && path.length > 1) {
    const nextDirection = directionFrom(path[0], path[1])
    if (safeMoves.includes(nextDirection)) {
      return {
        direction: nextDirection,
        strategy: 'BFS_TO_FOOD',
        pathFound: true,
        safeMoves,
        reason: 'BFS found the shortest safe path to food.',
      }
    }
  }

  if (safeMoves.length > 0) {
    const direction = safeMoves.map((move) => ({ move, score: freeSpaceAfterMove(state, move) })).sort((a, b) => b.score - a.score)[0].move
    return {
      direction,
      strategy: 'MAX_FREE_SPACE_FALLBACK',
      pathFound: Boolean(path),
      safeMoves,
      reason: 'Food path is blocked or risky; choosing the largest reachable space.',
    }
  }

  return {
    direction: legalDirections(state)[0] ?? state.snake.direction,
    strategy: 'NO_SAFE_MOVE',
    pathFound: false,
    safeMoves,
    reason: 'No safe direction is available.',
  }
}
