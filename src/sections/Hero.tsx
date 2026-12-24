import { useGSAP } from '@gsap/react'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { gsap, ScrollTrigger, SplitText } from '@/animations/gsapConfig'
import { ArrowSwap } from '@/components/ArrowSwap'
import { MagneticButton } from '@/components/MagneticButton'
import { Mark } from '@/components/Mark'
import { site } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { useSmoothScroll } from '@/lib/smoothScrollContext'

interface HeroProps {
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const reduced = useReducedMotion()
  const { scrollTo } = useSmoothScroll()

  const sectionRef = useRef<HTMLElement>(null)
  const nameFirstRef = useRef<HTMLSpanElement>(null)
  const nameLastRef = useRef<HTMLSpanElement>(null)

  // Entrance choreography — waits for the preloader curtain to lift.
  useGSAP(
    () => {
      if (!ready || reduced || !sectionRef.current) return
      const first = nameFirstRef.current
      const last = nameLastRef.current
      if (!first || !last) return

      const splitFirst = SplitText.create(first, {
        type: 'chars',
        charsClass: 'split-char',
      })
      const splitLast = SplitText.create(last, {
        type: 'chars',
        charsClass: 'split-char',
      })

      const tl = gsap.timeline({ delay: 0.05, defaults: { ease: 'expo.out' } })

      tl.fromTo('[data-hero="eyebrow"]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.12)
        .from(splitFirst.chars, { yPercent: 122, duration: 1.3, stagger: 0.042 }, 0.16)
        .from(splitLast.chars, { yPercent: 122, duration: 1.3, stagger: 0.04 }, 0.28)
        .fromTo('[data-hero="role"]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.62)
        .fromTo('[data-hero="intro"]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.74)
        .fromTo('[data-hero="cta"] > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 0.84)
        .fromTo('[data-hero="scroll"]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1.05)

      return () => {
        tl.kill()
        splitFirst.revert()
        splitLast.revert()
      }
    },
    { scope: sectionRef, dependencies: [ready, reduced] },
  )

  // Scroll parallax.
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
        .to('[data-hero="content"]', { opacity: 0.25, ease: 'none' }, 0)

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)

      return () => {
        window.removeEventListener('load', refresh)
        parallaxTl.kill()
      }
    },
    { scope: sectionRef, dependencies: [reduced] },
  )

  const goToAbout = () => scrollTo('#about')

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate flex flex-col overflow-hidden bg-ink text-paper"
    >
      <div
        data-hero="content"
        className="shell relative z-10 flex flex-1 flex-col pb-10 pt-[92px] sm:pb-12 md:pt-[108px] lg:pb-14 lg:pt-[110px]"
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
        </div>

        {/* Name */}
        <div className="relative mt-7 md:mt-10 lg:mt-[3.5vh]">
          <h1
            data-hero="name"
            aria-label={`${site.name} — ${site.role}`}
            className="hero-title hero-name relative z-[2] text-paper"
          >
            <span className="block overflow-hidden pt-[0.05em] pb-[0.18em] -mt-[0.05em] -mb-[0.18em]">
              <span ref={nameFirstRef} className="inline-block whitespace-nowrap">
                {site.firstName}
              </span>
            </span>
            <span className="mt-[-0.045em] block overflow-hidden whitespace-nowrap pl-[4vw] pt-[0.05em] pb-[0.18em] -mb-[0.18em] sm:pl-[8vw] lg:pl-[11vw]">
              <span ref={nameLastRef} className="inline-block italic text-ember">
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
            Full-Stack Developer
          </p>
        </div>

        {/* Bottom content */}
        <div className="mt-8 grid grid-cols-1 items-end gap-8 md:mt-10 md:grid-cols-12 md:gap-6 lg:gap-10">
          <div data-hero="intro" className="md:col-span-6 lg:col-span-5">
            <p className="max-w-md text-[1.02rem] leading-[1.65] text-mist sm:text-[1.125rem]">{site.heroIntro}</p>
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
          </div>
        </div>

        {/* Scroll cue */}
        <div
          data-hero="scroll"
          className="mt-8 flex items-center border-t border-paper/10 pt-4 md:mt-9"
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
          </button>
        </div>
      </div>
    </section>
  )
}
