import { useCallback, useMemo, useState } from 'react'
import { GameCanvas } from './components/GameCanvas'
import { GameHeader } from './components/GameHeader'
import { GamePanel } from './components/GamePanel'
import { HelpModal } from './components/HelpModal'
import { HIGH_SCORE_KEY } from './game/constants'
import { decideNextDirection } from './game/aiController'
import { changeDirection, createInitialState, setDifficulty, stepGame } from './game/snakeEngine'
import type { Difficulty, Direction, GameMode, GameState } from './game/types'
import { useGameLoop } from './hooks/useGameLoop'
import { useKeyboard } from './hooks/useKeyboard'
import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  const [storedHighScore, setStoredHighScore] = useLocalStorage(HIGH_SCORE_KEY, 0)
  const [state, setState] = useState(() => createInitialState(storedHighScore))
  const decision = useMemo(() => decideNextDirection(state), [state])

  const applyState = useCallback(
    (updater: (current: GameState) => GameState) => {
      setState((current) => {
        const next = updater(current)
        setStoredHighScore(Math.max(storedHighScore, next.highScore))
        return next
      })
    },
    [setStoredHighScore, storedHighScore],
  )

  useGameLoop(
    () => applyState((current) => stepGame(current, current.mode === 'ai' ? decideNextDirection(current).direction : undefined)),
    state.status === 'running' ? state.tickMs : null,
  )

  useKeyboard(
    (direction: Direction) => applyState((current) => changeDirection(current, direction)),
    state.mode === 'manual' && state.status === 'running',
  )

  const resetGame = useCallback(() => {
    setState((current) => createInitialState(Math.max(storedHighScore, current.highScore), current.difficulty, current.mode))
  }, [storedHighScore])

  const changeMode = (mode: GameMode) => {
    setState((current) => ({ ...current, mode }))
  }

  const changeGameDifficulty = (difficulty: Difficulty) => {
    setState((current) => setDifficulty(current, difficulty))
  }

  return (
    <main className="app-shell">
      <GameHeader />
      <div className={`game-layout ${state.mode === 'ai' ? 'ai-mode' : ''}`}>
        <section className="canvas-shell">
          <GameCanvas state={state} />
          <HelpModal state={state} onReset={resetGame} />
        </section>
        <GamePanel
          state={state}
          decision={decision}
          onStart={() => setState((current) => ({ ...current, status: 'running' }))}
          onPause={() => setState((current) => ({ ...current, status: current.status === 'running' ? 'paused' : current.status }))}
          onReset={resetGame}
          onModeChange={changeMode}
          onDifficultyChange={changeGameDifficulty}
        />
      </div>
    </main>
  )
}

export default App
