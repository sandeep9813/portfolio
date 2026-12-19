import { gsap, SplitText } from './gsapConfig'

export type SplitKind = 'lines' | 'words' | 'chars'

export interface RevealSplitOptions {
  type?: SplitKind
  /** ScrollTrigger start, e.g. 'top 85%'. */
  start?: string
  stagger?: number
  duration?: number
  delay?: number
  yPercent?: number
  ease?: string
  once?: boolean
}

const defaultStagger = (type: SplitKind) => (type === 'chars' ? 0.028 : type === 'words' ? 0.024 : 0.085)
const defaultDuration = (type: SplitKind) => (type === 'chars' ? 1.2 : 1.05)
const defaultYPercent = (type: SplitKind) => (type === 'chars' ? 118 : 110)

/**
 * Masked, accessible text reveal split with SplitText.
 * `autoSplit` keeps line breaks accurate across resizes, and the tween +
 * ScrollTrigger returned from `onSplit` are cleaned up automatically.
 * Returns a cleanup function that reverts the split.
 */
export function createRevealSplit(target: HTMLElement, options: RevealSplitOptions = {}): () => void {
  const {
    type = 'lines',
    start = 'top 85%',
    stagger = defaultStagger(type),
    duration = defaultDuration(type),
    delay = 0,
    yPercent = defaultYPercent(type),
    ease = 'expo.out',
    once = true,
  } = options

  const split = SplitText.create(target, {
    type,
    mask: type,
    linesClass: 'split-line',
    wordsClass: 'split-word',
    charsClass: 'split-char',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self[type], {
        yPercent,
        duration,
        delay,
        stagger,
        ease,
        scrollTrigger: {
          trigger: target,
          start,
          once,
        },
      })
    },
  })

  return () => split.revert()
}

/**
 * Character reveal for the hero name — no scroll trigger, driven by a timeline.
 */
export function createCharReveal(target: HTMLElement, options: { delay?: number; stagger?: number } = {}) {
  const { delay = 0, stagger = 0.035 } = options
  const split = SplitText.create(target, {
    type: 'chars',
    mask: 'chars',
    charsClass: 'split-char',
    autoSplit: true,
  })

  const tween = gsap.from(split.chars, {
    yPercent: 120,
    rotate: 4,
    duration: 1.25,
    delay,
    stagger,
    ease: 'expo.out',
  })

  return {
    tween,
    revert: () => {
      tween.kill()
      split.revert()
    },
  }
}

/**
 * Word-by-word scroll-scrubbed reveal for editorial statements.
 */
export function createScrubWords(target: HTMLElement, options: { start?: string; end?: string } = {}) {
  const { start = 'top 80%', end = 'bottom 55%' } = options
  const split = SplitText.create(target, {
    type: 'words',
    wordsClass: 'split-word',
    autoSplit: true,
  })

  const tween = gsap.fromTo(
    split.words,
    { opacity: 0.12 },
    {
      opacity: 1,
      ease: 'none',
      stagger: 0.08,
      scrollTrigger: {
        trigger: target,
        start,
        end,
        scrub: 0.6,
      },
    },
  )

  return () => {
    tween.kill()
    split.revert()
  }
}
