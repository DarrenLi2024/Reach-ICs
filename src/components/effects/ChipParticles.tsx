'use client'

import { useEffect, useRef } from 'react'

const PARTICLE_COUNT_PER_ZONE = 80
const CONNECTION_DIST = 140
const BASE_SPEED = 0.45

// 两个区域: 左上 (0-35%)  右下 (65-100%)
const zones = [
  { xMin: 0.05, xMax: 0.38, yMin: 0.05, yMax: 0.42 },
  { xMin: 0.62, xMax: 0.95, yMin: 0.58, yMax: 0.95 },
]

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number; alpha: number
  color: string
}

export function ChipParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const colors = ['#48BFE4', '#71B941', '#D6DB30', '#1676B9', '#C7924B']
    let particles: Particle[] = []
    let rid = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      init()
    }

    const init = () => {
      const w = canvas.width
      const h = canvas.height
      particles = []

      for (const zone of zones) {
        for (let i = 0; i < PARTICLE_COUNT_PER_ZONE; i++) {
          particles.push({
            x: zone.xMin * w + Math.random() * (zone.xMax - zone.xMin) * w,
            y: zone.yMin * h + Math.random() * (zone.yMax - zone.yMin) * h,
            vx: (Math.random() - 0.5) * BASE_SPEED,
            vy: (Math.random() - 0.5) * BASE_SPEED,
            size: Math.random() * 2 + 0.8,
            alpha: Math.random() * 0.35 + 0.08,
            color: colors[Math.floor(Math.random() * colors.length)],
          })
        }
      }
    }

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      // 连线
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < CONNECTION_DIST) {
            const a = (1 - dist / CONNECTION_DIST) * 0.12
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(72,191,228,${a.toFixed(3)})`
            ctx.lineWidth = 0.4
            ctx.stroke()
          }
        }
      }

      // 粒子
      for (const p of particles) {
        ctx.beginPath()
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        g.addColorStop(0, p.color)
        g.addColorStop(1, 'transparent')
        ctx.fillStyle = g
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.globalAlpha = p.alpha * 0.4
        ctx.fill()
        ctx.globalAlpha = 1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
        ctx.globalAlpha = 1

        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10
      }

      rid = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      cancelAnimationFrame(rid)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    />
  )
}
