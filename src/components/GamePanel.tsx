import type { AiDecision, Difficulty, GameMode, GameState } from '../game/types'
import { ScoreBoard } from './ScoreBoard'

interface Props {
  state: GameState
  decision: AiDecision
  onStart: () => void
  onPause: () => void
  onReset: () => void
  onModeChange: (mode: GameMode) => void
  onDifficultyChange: (difficulty: Difficulty) => void
}

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: '简单' },
  { value: 'normal', label: '普通' },
  { value: 'hard', label: '困难' },
]

export function GamePanel({ state, decision, onStart, onPause, onReset, onModeChange, onDifficultyChange }: Props) {
  return (
    <aside className="game-panel">
      <ScoreBoard state={state} decision={decision} />

      <div className="field">
        <span>模式</span>
        <div className="segmented">
          <button className={state.mode === 'manual' ? 'active' : ''} onClick={() => onModeChange('manual')}>
            手动
          </button>
          <button className={state.mode === 'ai' ? 'active' : ''} onClick={() => onModeChange('ai')}>
            AI 自动
          </button>
        </div>
      </div>

      <div className="field">
        <span>难度</span>
        <div className="segmented">
          {DIFFICULTIES.map((difficulty) => (
            <button
              key={difficulty.value}
              className={state.difficulty === difficulty.value ? 'active' : ''}
              onClick={() => onDifficultyChange(difficulty.value)}
            >
              {difficulty.label}
            </button>
          ))}
        </div>
      </div>

      <div className="controls">
        <button onClick={onStart}>{state.status === 'paused' ? '继续' : '开始'}</button>
        <button onClick={onPause}>暂停</button>
        <button onClick={onReset}>重开</button>
      </div>

      <div className="help">
        <h2>操作说明</h2>
        <p>方向键或 WASD 控制移动。AI 模式会自动根据 BFS 寻路与安全空间判断下一步。</p>
        <p>{decision.reason}</p>
      </div>
    </aside>
  )
}
