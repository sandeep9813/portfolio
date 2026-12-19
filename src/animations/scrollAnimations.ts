import { gsap } from './gsapConfig'

export interface FadeUpOptions {
  y?: number
  duration?: number
  stagger?: number
  delay?: number
  start?: string
  ease?: string
  once?: boolean
}

/** Fade + rise elements into view with a single ScrollTrigger. */
export function fadeUp(targets: gsap.TweenTarget, trigger: Element | string, options: FadeUpOptions = {}) {
  const { y = 36, duration = 1, stagger = 0.08, delay = 0, start = 'top 86%', ease = 'power3.out', once = true } = options

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    delay,
    stagger,
    ease,
    scrollTrigger: { trigger, start, once },
  })
}

export interface ParallaxOptions {
  yPercent?: number
  start?: string
  end?: string
  scrub?: number | boolean
}

/** Subtle vertical parallax between two scroll positions. */
export function parallax(target: gsap.TweenTarget, trigger: Element | string, options: ParallaxOptions = {}) {
  const { yPercent = 8, start = 'top bottom', end = 'bottom top', scrub = true } = options

  return gsap.fromTo(
    target,
    { yPercent: yPercent },
    {
      yPercent: -yPercent,
      ease: 'none',
      scrollTrigger: { trigger, start, end, scrub },
    },
  )
}

export interface CountUpOptions {
  duration?: number
  start?: string
  format?: (value: number) => string
}

/** Animate a numeric counter once when it enters the viewport. */
export function countUp(target: HTMLElement, value: number, trigger: Element, options: CountUpOptions = {}) {
  const { duration = 1.8, start = 'top 88%', format = (v: number) => String(Math.round(v)) } = options
  const proxy = { value: 0 }

  return gsap.to(proxy, {
    value,
    duration,
    ease: 'power2.out',
    scrollTrigger: { trigger, start, once: true },
    onUpdate: () => {
      target.textContent = format(proxy.value)
    },
  })
}

/** Draw a vertical timeline line as the user scrolls through it. */
export function drawTimelineLine(line: Element, trigger: Element) {
  return gsap.fromTo(
    line,
    { scaleY: 0 },
    {
      scaleY: 1,
      transformOrigin: 'top center',
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: 'top 72%',
        end: 'bottom 70%',
        scrub: 0.5,
      },
    },
  )
}
