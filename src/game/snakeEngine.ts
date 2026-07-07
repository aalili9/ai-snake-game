import { DIFFICULTY_SPEED, DIRECTIONS, MIN_TICK_MS, OPPOSITE_DIRECTION, SCORE_PER_FOOD } from './constants'
import { hitsBody, isOutOfBounds, samePoint } from './collision'
import { createFood } from './food'
import type { Difficulty, Direction, GameMode, GameState, Point } from './types'

export function createInitialState(highScore = 0, difficulty: Difficulty = 'normal', mode: GameMode = 'manual'): GameState {
  const body: Point[] = [
    { x: 11, y: 12 },
    { x: 10, y: 12 },
    { x: 9, y: 12 },
  ]

  return {
    snake: { body, direction: 'RIGHT', nextDirection: 'RIGHT' },
    food: { position: createFood(body) },
    score: 0,
    highScore,
    status: 'idle',
    mode,
    difficulty,
    tickMs: DIFFICULTY_SPEED[difficulty],
  }
}

export function canTurn(current: Direction, next: Direction) {
  return OPPOSITE_DIRECTION[current] !== next
}

export function changeDirection(state: GameState, direction: Direction): GameState {
  if (!canTurn(state.snake.direction, direction)) return state
  return { ...state, snake: { ...state.snake, nextDirection: direction } }
}

export function setDifficulty(state: GameState, difficulty: Difficulty): GameState {
  if (state.status === 'running') return state
  return { ...state, difficulty, tickMs: DIFFICULTY_SPEED[difficulty] }
}

export function stepGame(state: GameState, forcedDirection?: Direction): GameState {
  if (state.status !== 'running') return state

  const direction = forcedDirection && canTurn(state.snake.direction, forcedDirection) ? forcedDirection : state.snake.nextDirection
  const delta = DIRECTIONS[direction]
  const head = state.snake.body[0]
  const nextHead = { x: head.x + delta.x, y: head.y + delta.y }
  const willEat = samePoint(nextHead, state.food.position)
  const bodyForCollision = willEat ? state.snake.body : state.snake.body.slice(0, -1)

  if (isOutOfBounds(nextHead) || hitsBody(nextHead, bodyForCollision)) {
    return { ...state, status: 'gameover', highScore: Math.max(state.highScore, state.score) }
  }

  const body = [nextHead, ...state.snake.body]
  if (!willEat) body.pop()

  const nextScore = willEat ? state.score + SCORE_PER_FOOD : state.score
  const speedBonus = Math.floor(nextScore / 50) * 8

  return {
    ...state,
    snake: { body, direction, nextDirection: direction },
    food: { position: willEat ? createFood(body) : state.food.position },
    score: nextScore,
    highScore: Math.max(state.highScore, nextScore),
    tickMs: Math.max(MIN_TICK_MS, DIFFICULTY_SPEED[state.difficulty] - speedBonus),
  }
}
