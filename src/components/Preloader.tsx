import { useGSAP } from '@gsap/react'
import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/animations/gsapConfig'
import { currentYear, site } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { Mark } from './Mark'

interface PreloaderProps {
  onReveal: () => void
}

export function Preloader({ onReveal }: PreloaderProps) {
  const reduced = useReducedMotion()
  const [assetsReady, setAssetsReady] = useState(false)
  const [gone, setGone] = useState(false)

  const rootRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    let hardStopId = 0
    let loadHandler: (() => void) | null = null

    const fontsReady: Promise<unknown> = document.fonts?.ready ?? Promise.resolve()
    const windowReady =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            loadHandler = () => resolve()
            window.addEventListener('load', loadHandler, { once: true })
          })

    const minDisplay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, reduced ? 250 : 1250)
    })

    const hardStop = new Promise<void>((resolve) => {
      hardStopId = window.setTimeout(resolve, 5000)
    })

    Promise.race([Promise.all([fontsReady, windowReady, minDisplay]), hardStop]).then(() => {
      if (!cancelled) setAssetsReady(true)
    })

    return () => {
      cancelled = true
      window.clearTimeout(hardStopId)
      if (loadHandler) window.removeEventListener('load', loadHandler)
    }
  }, [reduced])

  useGSAP(
    () => {
      if (reduced) return
      const tl = gsap.timeline()
      tl.fromTo('[data-pre-meta]', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power2.out' })
        .fromTo(
          '[data-pre-mark]',
          { scale: 0.4, rotate: -110, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: 'expo.out' },
          0.08,
        )
        .fromTo(
          '[data-pre-logo]',
          { yPercent: 45, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out' },
          0.16,
        )
        .fromTo('[data-pre-tagline]', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.35)
        .fromTo(
          ['[data-pre-progress]', '[data-pre-counter]'],
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'expo.out' },
          0.42,
        )
    },
    { dependencies: [reduced] },
  )

  useGSAP(
    () => {
      if (!assetsReady) return
      const root = rootRef.current
      const inner = innerRef.current
      const counter = counterRef.current
      const bar = barRef.current
      if (!root || !inner || !counter || !bar) return

      const proxy = { value: 0 }
      const setProgress = () => {
        counter.textContent = String(Math.round(proxy.value)).padStart(3, '0')
        bar.style.transform = `scaleX(${proxy.value / 100})`
      }

      const reveal = () => {
        onReveal()
        root.style.pointerEvents = 'none'
      }

      if (reduced) {
        const tl = gsap.timeline({
          onComplete: () => {
            reveal()
            setGone(true)
          },
        })
        tl.to(proxy, { value: 100, duration: 0.18, ease: 'none', onUpdate: setProgress })
        return
      }

      const tl = gsap.timeline()
      tl.to(proxy, { value: 100, duration: 0.7, ease: 'power2.inOut', onUpdate: setProgress })
        .to(inner, { y: -48, opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=0.08')
        .add(reveal, '-=0.2')
        .to(root, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=0.18')
        .add(() => setGone(true))
    },
    { dependencies: [assetsReady, reduced, onReveal] },
  )

  if (gone) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] overflow-hidden bg-ink text-paper will-change-transform"
      style={{ background: 'var(--preloader-backdrop)' }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.16] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_72%)]"
      />

      <div ref={innerRef} aria-hidden="true" className="relative z-10 flex h-full flex-col justify-between px-5 py-5 sm:px-8 sm:py-7 md:px-12 md:py-9">
        <div data-pre-meta className="flex items-center justify-between gap-4 font-sans text-[0.8125rem] text-mist">
          <span className="font-medium text-paper/80">{site.name}</span>
          <span className="hidden text-ash sm:inline">Portfolio — Vol. 01</span>
          <span className="font-mono text-[10px] tracking-[0.04em]">{currentYear}</span>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-4">
              <span data-pre-mark className="inline-flex text-ember">
                <Mark className="h-9 w-9 md:h-12 md:w-12" strokeWidth={1.4} />
              </span>
              <span data-pre-logo className="font-serif text-[clamp(5rem,12.5vw,9.75rem)] leading-none tracking-[-0.035em]">
                {site.initials}
                <span className="text-ember">.</span>
              </span>
            </div>
            <p data-pre-tagline className="mt-5 font-serif text-lg italic leading-none text-mist sm:text-xl">
              Loading the experience
            </p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-5 sm:gap-10">
          <div data-pre-progress className="min-w-0 flex-1 pb-1 sm:pb-2">
            <div className="mb-3 flex items-center justify-between gap-4 font-sans text-xs text-mist">
              <span>Assembling the frame</span>
              <span className="hidden font-mono text-[10px] tracking-[0.04em] text-ash sm:inline">SS / 001</span>
            </div>
            <div className="h-px w-full overflow-hidden bg-paper/15">
              <div ref={barRef} className="h-full w-full origin-left bg-ember" style={{ transform: 'scaleX(0)' }} />
            </div>
          </div>
          <div
            data-pre-counter
            className="shrink-0 font-serif text-[clamp(3.8rem,11vw,9rem)] leading-[0.8] tracking-[-0.03em] tabular-nums"
          >
            <span ref={counterRef}>000</span>
            <span className="ml-0.5 align-top font-serif text-[0.38em] italic text-ember">%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
