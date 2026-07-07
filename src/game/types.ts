export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'
export type GameStatus = 'idle' | 'running' | 'paused' | 'gameover'
export type GameMode = 'manual' | 'ai'
export type Difficulty = 'easy' | 'normal' | 'hard'

export interface Point {
  x: number
  y: number
}

export interface Snake {
  body: Point[]
  direction: Direction
  nextDirection: Direction
}

export interface Food {
  position: Point
}

export interface GameState {
  snake: Snake
  food: Food
  score: number
  highScore: number
  status: GameStatus
  mode: GameMode
  difficulty: Difficulty
  tickMs: number
}

export interface AiDecision {
  direction: Direction
  strategy: 'BFS_TO_FOOD' | 'MAX_FREE_SPACE_FALLBACK' | 'NO_SAFE_MOVE'
  pathFound: boolean
  safeMoves: Direction[]
  reason: string
}
