import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { ScrollTrigger } from '@/animations/gsapConfig'
import { gsap } from '@/animations/gsapConfig'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { SmoothScrollContext, type ScrollToOptions, type SmoothScrollContextValue } from './smoothScrollContext'

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const lockCount = useRef(0)

  useEffect(() => {
    if (reduced) return

    const instance = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    })

    lenisRef.current = instance
    if (lockCount.current > 0) instance.stop()

    const onScroll = () => ScrollTrigger.update()
    instance.on('scroll', onScroll)

    const raf = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      instance.off('scroll', onScroll)
      instance.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const scrollTo = useCallback(
    (target: string | number, options?: ScrollToOptions) => {
      const instance = lenisRef.current
      if (instance) {
        instance.scrollTo(target, {
          offset: options?.offset ?? 0,
          immediate: options?.immediate,
          duration: 1.4,
        })
        return
      }

      if (typeof target === 'string') {
        const el = document.querySelector(target)
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
      }
    },
    [reduced],
  )

  const lock = useCallback(() => {
    lockCount.current += 1
    if (lockCount.current === 1) {
      document.documentElement.classList.add('is-locked')
      lenisRef.current?.stop()
    }
  }, [])

  const unlock = useCallback(() => {
    lockCount.current = Math.max(0, lockCount.current - 1)
    if (lockCount.current === 0) {
      document.documentElement.classList.remove('is-locked')
      lenisRef.current?.start()
    }
  }, [])

  const value = useMemo<SmoothScrollContextValue>(
    () => ({ scrollTo, lock, unlock }),
    [scrollTo, lock, unlock],
  )

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
}
