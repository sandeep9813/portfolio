import { useEffect, useRef } from 'react'
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery'

export function CustomCursor() {
  const finePointer = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = finePointer && !reduced
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!enabled) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return
    const label = ring.querySelector<HTMLElement>('.cursor-label')
    const root = document.documentElement

    root.classList.add('cursor-enabled')

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let dotX = targetX
    let dotY = targetY
    let ringX = targetX
    let ringY = targetY
    let rafId = 0
    let visible = false

    const render = () => {
      dotX += (targetX - dotX) * 0.6
      dotY += (targetY - dotY) * 0.6
      ringX += (targetX - ringX) * 0.16
      ringY += (targetY - ringY) * 0.16
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      rafId = requestAnimationFrame(render)
    }

    const show = () => {
      if (visible) return
      visible = true
      dot.classList.add('is-visible')
      ring.classList.add('is-visible')
    }

    const setMode = (mode: string, text = '') => {
      if (ring.dataset.mode === mode && label?.textContent === text) return
      ring.dataset.mode = mode
      if (label) label.textContent = text
      dot.dataset.hidden = mode === 'view' ? 'true' : 'false'
    }

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!visible) {
        dotX = targetX
        dotY = targetY
        ringX = targetX
        ringY = targetY
        show()
      }
    }

    const onOver = (event: Event) => {
      const target = event.target as Element | null
      if (!target) return
      const viewTarget = target.closest<HTMLElement>('[data-cursor="view"]')
      if (viewTarget) {
        setMode('view', viewTarget.dataset.cursorLabel ?? 'View')
        return
      }
      if (target.closest('a, button, [data-cursor="hover"]')) {
        setMode('hover')
        return
      }
      setMode('')
    }

    const onLeave = () => {
      visible = false
      dot.classList.remove('is-visible')
      ring.classList.remove('is-visible')
    }

    const onEnter = () => show()
    const onDown = () => {
      ring.dataset.down = 'true'
    }
    const onUp = () => {
      ring.dataset.down = 'false'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.documentElement.addEventListener('pointerenter', onEnter)

    render()

    return () => {
      cancelAnimationFrame(rafId)
      root.classList.remove('cursor-enabled')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.removeEventListener('pointerenter', onEnter)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={dotRef} className="cursor-dot-el" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring-el" data-mode="" aria-hidden="true">
        <span className="cursor-label">View</span>
      </div>
    </>
  )
}
