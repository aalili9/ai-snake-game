import type { AiDecision, GameState } from '../game/types'

interface Props {
  state: GameState
  decision: AiDecision
}

export function ScoreBoard({ state, decision }: Props) {
  return (
    <section className="score-board">
      <div>
        <span>得分</span>
        <strong>{state.score}</strong>
      </div>
      <div>
        <span>最高分</span>
        <strong>{state.highScore}</strong>
      </div>
      <div>
        <span>AI 策略</span>
        <strong>{decision.strategy}</strong>
      </div>
      <div>
        <span>下一步</span>
        <strong>{decision.direction}</strong>
      </div>
      <div>
        <span>安全方向</span>
        <strong>{decision.safeMoves.length}</strong>
      </div>
      <div>
        <span>找到路径</span>
        <strong>{decision.pathFound ? '是' : '否'}</strong>
      </div>
    </section>
  )
}
