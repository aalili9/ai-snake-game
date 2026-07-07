import { useEffect, useRef } from 'react'
import { CANVAS_SIZE, CELL_SIZE, GRID_SIZE } from '../game/constants'
import type { GameState } from '../game/types'

interface Props {
  state: GameState
}

export function GameCanvas({ state }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
    ctx.fillStyle = '#06111f'
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

    ctx.strokeStyle = 'rgba(79, 209, 197, 0.13)'
    ctx.lineWidth = 1
    for (let index = 0; index <= GRID_SIZE; index += 1) {
      const pos = index * CELL_SIZE + 0.5
      ctx.beginPath()
      ctx.moveTo(pos, 0)
      ctx.lineTo(pos, CANVAS_SIZE)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, pos)
      ctx.lineTo(CANVAS_SIZE, pos)
      ctx.stroke()
    }

    state.snake.body.forEach((segment, index) => {
      const gradient = ctx.createLinearGradient(
        segment.x * CELL_SIZE,
        segment.y * CELL_SIZE,
        (segment.x + 1) * CELL_SIZE,
        (segment.y + 1) * CELL_SIZE,
      )
      gradient.addColorStop(0, index === 0 ? '#faff8a' : '#39f2a6')
      gradient.addColorStop(1, index === 0 ? '#18d9ff' : '#0da87d')
      ctx.fillStyle = gradient
      ctx.shadowBlur = index === 0 ? 18 : 8
      ctx.shadowColor = '#23f6c8'
      ctx.fillRect(segment.x * CELL_SIZE + 2, segment.y * CELL_SIZE + 2, CELL_SIZE - 4, CELL_SIZE - 4)
    })

    ctx.shadowBlur = 20
    ctx.shadowColor = '#ff6b4a'
    ctx.fillStyle = '#ff674d'
    ctx.beginPath()
    ctx.arc(
      state.food.position.x * CELL_SIZE + CELL_SIZE / 2,
      state.food.position.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE * 0.34,
      0,
      Math.PI * 2,
    )
    ctx.fill()
    ctx.shadowBlur = 0
  }, [state])

  return <canvas className="game-canvas" ref={canvasRef} width={CANVAS_SIZE} height={CANVAS_SIZE} />
}
