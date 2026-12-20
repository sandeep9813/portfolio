import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  z: number
  radius: number
  vx: number
  vy: number
  alpha: number
  twinkle: number
  phase: number
  ember: boolean
  streak: number
}

/** Canvas dust field: depth-layered particles with a faint ember minority. */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = reducedQuery.matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let raf = 0
    let pageVisible = document.visibilityState === 'visible'
    let inView = true

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    const colors = { paper: '232, 241, 255', ember: '105, 170, 255' }

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement)
      const paper = styles.getPropertyValue('--particle-paper-rgb').trim()
      const ember = styles.getPropertyValue('--particle-ember-rgb').trim()
      if (paper) colors.paper = paper.replace(/\s+/g, ', ')
      if (ember) colors.ember = ember.replace(/\s+/g, ', ')
    }

    readThemeColors()

    const createParticle = (initial: boolean): Particle => {
      const z = Math.random() * 0.85 + 0.15
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + 12,
        z,
        radius: (0.45 + Math.random() * 1.45) * z + 0.25,
        vx: (Math.random() - 0.5) * 0.14 * z,
        vy: -(0.05 + Math.random() * 0.17) * z,
        alpha: 0.16 + Math.random() * 0.48,
        twinkle: 0.4 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        ember: Math.random() < 0.1,
        streak: Math.random() < 0.08 ? 6 + Math.random() * 10 : 0,
      }
    }

    const createParticles = () => {
      const count = width < 768 ? 26 : width < 1280 ? 52 : 72
      particles = Array.from({ length: count }, () => createParticle(true))
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      pointer.x += (pointer.targetX - pointer.x) * 0.045
      pointer.y += (pointer.targetY - pointer.y) * 0.045

      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx
          p.y += p.vy
          if (p.y < -24) {
            p.y = height + 12
            p.x = Math.random() * width
          }
          if (p.x < -24) p.x = width + 12
          if (p.x > width + 24) p.x = -12
        }

        const px = p.x + pointer.x * 30 * p.z
        const py = p.y + pointer.y * 20 * p.z
        const twinkle = 0.62 + 0.38 * Math.sin(time * 0.001 * p.twinkle + p.phase)
        const alpha = p.alpha * twinkle
        const color = p.ember ? colors.ember : colors.paper

        if (p.streak > 0) {
          ctx.beginPath()
          ctx.strokeStyle = `rgba(${color}, ${alpha})`
          ctx.lineWidth = p.radius * 0.85
          ctx.lineCap = 'round'
          ctx.moveTo(px, py)
          ctx.lineTo(px - p.vx * p.streak * 7, py - p.vy * p.streak * 7)
          ctx.stroke()
        } else {
          ctx.beginPath()
          ctx.fillStyle = `rgba(${color}, ${alpha})`
          ctx.arc(px, py, p.radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (time: number) => {
      draw(time)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (raf || reduced || !pageVisible || !inView) return
      raf = requestAnimationFrame(loop)
    }

    const stop = () => {
      if (!raf) return
      cancelAnimationFrame(raf)
      raf = 0
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles()
      if (reduced) draw(0)
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX / window.innerWidth - 0.5
      pointer.targetY = event.clientY / window.innerHeight - 0.5
    }

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === 'visible'
      if (pageVisible) start()
      else stop()
    }

    const onReducedChange = () => {
      reduced = reducedQuery.matches
      if (reduced) {
        stop()
        draw(0)
      } else {
        start()
      }
    }

    const themeObserver = new MutationObserver(() => {
      readThemeColors()
      if (reduced) draw(0)
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    resize()
    if (!reduced) start()
    if (reduced) draw(0)

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reduced) draw(0)
    })
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true
        if (inView) start()
        else stop()
      },
      { threshold: 0 },
    )
    intersectionObserver.observe(canvas)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedQuery.addEventListener('change', onReducedChange)

    return () => {
      stop()
      themeObserver.disconnect()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedQuery.removeEventListener('change', onReducedChange)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
