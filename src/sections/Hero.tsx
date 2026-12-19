import { useGSAP } from '@gsap/react'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { gsap, ScrollTrigger, SplitText } from '@/animations/gsapConfig'
import { ArrowSwap } from '@/components/ArrowSwap'
import { MagneticButton } from '@/components/MagneticButton'
import { Mark } from '@/components/Mark'
import { ParticleField } from '@/components/ParticleField'
import { currentYear, site } from '@/data/portfolio'
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery'
import { useSmoothScroll } from '@/lib/smoothScrollContext'

interface HeroProps {
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const reduced = useReducedMotion()
  const finePointer = useFinePointer()
  const { scrollTo } = useSmoothScroll()

  const sectionRef = useRef<HTMLElement>(null)
  const nameFirstRef = useRef<HTMLSpanElement>(null)
  const nameLastRef = useRef<HTMLSpanElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)

  // Entrance choreography — waits for the preloader curtain to lift.
  useGSAP(
    () => {
      if (!ready || reduced || !sectionRef.current) return
      const first = nameFirstRef.current
      const last = nameLastRef.current
      if (!first || !last) return

      const splitFirst = SplitText.create(first, {
        type: 'chars',
        mask: 'chars',
        charsClass: 'split-char',
      })
      const splitLast = SplitText.create(last, {
        type: 'chars',
        mask: 'chars',
        charsClass: 'split-char',
      })

      const tl = gsap.timeline({ delay: 0.05, defaults: { ease: 'expo.out' } })

      tl.fromTo('[data-hero="eyebrow"]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.12)
        .from(splitFirst.chars, { yPercent: 122, duration: 1.3, stagger: 0.042 }, 0.16)
        .from(splitLast.chars, { yPercent: 122, duration: 1.3, stagger: 0.04 }, 0.28)
        .fromTo('[data-hero="role"]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.62)
        .fromTo('[data-hero="intro"]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.74)
        .fromTo('[data-hero="cta"] > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.84)
        .fromTo(
          '[data-hero="badge"]',
          { scale: 0.55, opacity: 0, rotate: -40 },
          { scale: 1, opacity: 1, rotate: 0, duration: 1.3 },
          0.5,
        )
        .fromTo('[data-hero="meta"]', { opacity: 0 }, { opacity: 1, duration: 1 }, 0.9)
        .fromTo('[data-hero="scroll"]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1.05)

      return () => {
        tl.kill()
        splitFirst.revert()
        splitLast.revert()
      }
    },
    { scope: sectionRef, dependencies: [ready, reduced] },
  )

  // Scroll parallax + mouse-responsive glow and badge tilt.
  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || reduced) return

      const parallaxTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      parallaxTl
        .to('[data-hero="name"]', { yPercent: 16, ease: 'none' }, 0)
        .to('[data-hero="badge"]', { y: 150, ease: 'none' }, 0)
        .to('[data-hero="orb"]', { yPercent: 26, ease: 'none' }, 0)
        .to('[data-hero="content"]', { opacity: 0.25, ease: 'none' }, 0)

      const cleanups: Array<() => void> = []

      const glow = glowRef.current
      if (finePointer && glow) {
        gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 0 })
        const moveX = gsap.quickTo(glow, 'x', { duration: 1.15, ease: 'power3.out' })
        const moveY = gsap.quickTo(glow, 'y', { duration: 1.15, ease: 'power3.out' })
        let visible = false

        const badge = badgeRef.current
        const tilt = badge ? gsap.quickTo(badge, 'rotation', { duration: 1.2, ease: 'power3.out' }) : null

        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect()
          if (event.clientY < rect.top || event.clientY > rect.bottom) return
          const x = event.clientX - rect.left
          const y = event.clientY - rect.top
          if (!visible) {
            visible = true
            gsap.set(glow, { x, y })
            gsap.to(glow, { opacity: 1, duration: 0.9, ease: 'power2.out' })
          }
          moveX(x)
          moveY(y)
          tilt?.((x / Math.max(1, rect.width) - 0.5) * 22)
        }

        const onLeave = () => {
          visible = false
          gsap.to(glow, { opacity: 0, duration: 0.6, ease: 'power2.out' })
        }

        section.addEventListener('pointermove', onMove)
        section.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          section.removeEventListener('pointermove', onMove)
          section.removeEventListener('pointerleave', onLeave)
        })
      }

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)

      return () => {
        cleanups.forEach((cleanup) => cleanup())
        window.removeEventListener('load', refresh)
        parallaxTl.kill()
      }
    },
    { scope: sectionRef, dependencies: [reduced, finePointer] },
  )

  const goToAbout = () => scrollTo('#about')

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: 'var(--hero-backdrop)' }}
      />
      <div
        data-hero="orb"
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18vw] -top-[16vh] -z-10 h-[82vmin] w-[82vmin] rounded-full"
        style={{
          background: 'var(--hero-orb)',
          filter: 'blur(14px)',
        }}
      />
      <ParticleField className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-90" />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[640px] w-[640px] rounded-full opacity-0"
        style={{
          background: 'var(--hero-glow)',
        }}
      />
      <div aria-hidden="true" className="hero-lines pointer-events-none absolute inset-0 -z-10">
        <div className="hero-rule absolute inset-y-0 left-[4vw] hidden w-px lg:block" />
        <div className="hero-rule absolute inset-y-0 right-[4vw] hidden w-px lg:block" />
      </div>

      <div
        data-hero="content"
        className="shell relative z-10 flex min-h-[100svh] flex-1 flex-col pb-5 pt-[92px] sm:pb-7 md:pt-[108px] lg:pb-7 lg:pt-[110px]"
      >
        {/* Top meta */}
        <div className="flex items-center justify-between gap-4">
          <p
            data-hero="eyebrow"
            className="flex items-center gap-3 font-serif text-[1.5rem] italic leading-none text-paper/90 sm:text-[1.75rem]"
          >
            <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 rotate-45 bg-ember" />
            Hello, I&apos;m
          </p>
          <p
            data-hero="meta"
            className="hidden font-sans text-xs tracking-[0.01em] text-ash sm:block"
          >
            Portfolio — Vol. 01 / {currentYear}
          </p>
        </div>

        {/* Name + rotating badge */}
        <div className="relative mt-7 md:mt-10 lg:mt-[3.5vh]">
          <div
            ref={badgeRef}
            data-hero="badge"
            aria-hidden="true"
            className="pointer-events-none absolute right-[1vw] top-1 z-[1] hidden h-[150px] w-[150px] lg:block xl:right-[2.5vw] xl:top-3 xl:h-[178px] xl:w-[178px]"
          >
            <div className="relative h-full w-full">
              <div className="absolute inset-0 rounded-full border border-paper/12" />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'var(--hero-badge)',
                }}
              />
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slower">
                <defs>
                  <path
                    id="hero-badge-circle"
                    d="M 100,100 m -76,0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
                  />
                </defs>
                <text
                  className="fill-paper/70 font-sans"
                  style={{ fontSize: '10.5px', fontWeight: 500, letterSpacing: '0.08em' }}
                >
                  <textPath href="#hero-badge-circle" startOffset="0%">
                    Full-Stack Developer · Creative Engineer · Crafted with care ·&nbsp;
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-[31%] flex items-center justify-center rounded-full border border-paper/10 bg-ink/55 text-ember backdrop-blur-sm">
                <Mark className="h-7 w-7 xl:h-9 xl:w-9" strokeWidth={1.5} />
              </div>
            </div>
          </div>

          <h1
            data-hero="name"
            aria-label={`${site.name} — ${site.role}`}
            className="hero-title hero-name relative z-[2] text-paper"
          >
            <span className="block pb-[0.02em]">
              <span ref={nameFirstRef} className="inline-block whitespace-nowrap">
                {site.firstName}
              </span>
            </span>
            <span className="mt-[-0.045em] block whitespace-nowrap pl-[4vw] sm:pl-[8vw] lg:pl-[11vw]">
              <span ref={nameLastRef} className="text-outline inline-block italic">
                {site.lastName}
              </span>
              <Mark
                strokeWidth={2.4}
                className="ml-1 inline-block h-[0.3em] w-[0.3em] align-top text-ember md:ml-2"
              />
            </span>
          </h1>
        </div>

        {/* Role */}
        <div data-hero="role" className="mt-6 flex items-center gap-4 md:mt-8">
          <span aria-hidden="true" className="hidden h-px w-12 shrink-0 bg-paper/40 sm:block" />
          <p className="font-sans text-[0.95rem] font-medium leading-none tracking-[-0.005em] text-paper/80 sm:text-base">
            Full-Stack Developer{' '}
            <span className="mx-1 font-serif text-[1.4em] font-normal italic text-ember">&amp;</span>{' '}
            Creative Engineer
          </p>
        </div>

        {/* Bottom content */}
        <div className="mt-auto grid grid-cols-1 items-end gap-8 pt-9 sm:pt-11 md:grid-cols-12 md:gap-6 lg:gap-10 lg:pt-10">
          <div data-hero="intro" className="md:col-span-6 lg:col-span-5">
            <p className="max-w-md text-[1.02rem] leading-[1.65] text-mist sm:text-[1.125rem]">{site.heroIntro}</p>
            <div className="mt-6 flex items-center gap-2.5">
              <span className="status-dot" aria-hidden="true" />
              <span className="font-sans text-[0.8125rem] text-paper/70">{site.availability}</span>
            </div>
          </div>
          <div
            data-hero="cta"
            className="flex flex-wrap items-center gap-x-6 gap-y-5 md:col-span-6 lg:col-span-6 lg:col-start-7 lg:justify-end"
          >
            <MagneticButton
              href="#projects"
              variant="solid"
              size="lg"
              icon={<ArrowSwap className="h-4 w-4" />}
            >
              Explore my work
            </MagneticButton>
            <MagneticButton
              href="#contact"
              variant="outline"
              size="lg"
              strength={0.16}
              icon={<ArrowSwap className="h-4 w-4" />}
            >
              Let&apos;s talk
            </MagneticButton>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          data-hero="scroll"
          className="mt-8 flex items-center justify-between gap-4 border-t border-paper/10 pt-4 md:mt-9"
        >
          <button
            type="button"
            onClick={goToAbout}
            className="group flex items-center gap-3 text-left"
            aria-label="Scroll to the about section"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-paper/20 text-ember transition-colors duration-500 ease-expo group-hover:border-paper/60 group-hover:bg-paper/5">
              <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="font-sans text-[0.8125rem] font-medium text-mist transition-colors duration-300 group-hover:text-paper">
              Scroll to explore
            </span>
          </button>
          <span className="hidden font-serif text-[1rem] italic text-ash sm:inline">
            Design, engineering, motion
          </span>
        </div>
      </div>
    </section>
  )
}
