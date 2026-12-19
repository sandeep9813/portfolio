import { useGSAP } from '@gsap/react'
import { useRef } from 'react'
import { useReducedMotion } from './useMediaQuery'

type Setup = (scope: HTMLElement) => void | (() => void)

/**
 * Scoped GSAP setup with automatic cleanup (including returned cleanup
 * functions such as SplitText.revert) and reduced-motion opt-out.
 */
export function useGSAPAnimation<T extends HTMLElement = HTMLDivElement>(setup: Setup, deps: unknown[] = []) {
  const scope = useRef<T>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !scope.current) return
      return setup(scope.current)
    },
    { scope, dependencies: [reduced, ...deps] },
  )

  return scope
}
