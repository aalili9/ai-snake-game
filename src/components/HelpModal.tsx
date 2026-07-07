import type { GameState } from '../game/types'

interface Props {
  state: GameState
  onReset: () => void
}

export function HelpModal({ state, onReset }: Props) {
  if (state.status !== 'gameover') return null

  return (
    <div className="game-over">
      <div>
        <p className="eyebrow">Game Over</p>
        <h2>本局得分 {state.score}</h2>
        <p>最高分 {state.highScore}</p>
        <button onClick={onReset}>重新开始</button>
      </div>
    </div>
  )
}
