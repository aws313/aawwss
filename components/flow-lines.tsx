"use client"

import { useEffect, useRef } from 'react'

// Bold, curved lines that flow across the page behind the content.
// They bend toward the cursor when it comes close, spring back when it leaves,
// and bend much deeper while the mouse button is held down.

const LINE_COUNT = 9
const POINT_COUNT = 80
const REACH = 190          // px: distance at which the cursor starts to bend a line
const PRESS_BOOST = 2.1    // how much deeper the bend is while the button is pressed

type Line = { base: number; phase: number; amp: number; pts: { y: number; v: number }[] }

export function FlowLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let lines: Line[] = []
    let t = 0
    let raf = 0
    const mouse = { x: -9999, y: -9999, active: false, down: false }

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      lines = Array.from({ length: LINE_COUNT }, (_, i) => ({
        base: (i + 1) / (LINE_COUNT + 1),
        phase: i * 0.8,
        amp: 0.03 + 0.012 * (i % 3),
        pts: Array.from({ length: POINT_COUNT }, () => ({ y: 0, v: 0 })),
      }))
    }

    const frame = () => {
      t += 0.012
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      for (const line of lines) {
        const baseY = line.base * h
        const xs: number[] = []
        const ys: number[] = []

        for (let j = 0; j < POINT_COUNT; j++) {
          const x = (j / (POINT_COUNT - 1)) * w
          // gentle travelling wave = the flowing motion at rest
          const restY = baseY + Math.sin(x * 0.0042 + t * 0.7 + line.phase) * line.amp * h

          // cursor influence: bend toward the pointer, strongest when close
          let target = 0
          if (mouse.active) {
            const dx = x - mouse.x
            const dy = restY - mouse.y
            const dist = Math.hypot(dx, dy)
            if (dist < REACH) {
              const f = (1 - dist / REACH) ** 2
              const pull = mouse.down ? PRESS_BOOST : 0.55
              target = -dy * f * pull
            }
          }

          const p = line.pts[j]
          const acc = (target - p.y) * 0.075
          p.v = (p.v + acc) * 0.84
          p.y += p.v
          xs.push(x)
          ys.push(restY + p.y)
        }

        // draw as a smooth curve through midpoints
        ctx.beginPath()
        ctx.moveTo(xs[0], ys[0])
        for (let j = 1; j < POINT_COUNT - 1; j++) {
          const mx = (xs[j] + xs[j + 1]) / 2
          const my = (ys[j] + ys[j + 1]) / 2
          ctx.quadraticCurveTo(xs[j], ys[j], mx, my)
        }
        ctx.lineTo(xs[POINT_COUNT - 1], ys[POINT_COUNT - 1])

        ctx.strokeStyle = 'oklch(0.97 0.012 85 / 0.32)'
        ctx.lineWidth = 3
        ctx.shadowColor = 'oklch(0.97 0.012 85 / 0.35)'
        ctx.shadowBlur = 10
        ctx.stroke()
      }

      raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const onDown = () => { mouse.down = true }
    const onUp = () => { mouse.down = false }
    const onLeave = () => { mouse.active = false; mouse.down = false }

    build()
    frame()
    window.addEventListener('resize', build)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', build)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
}
