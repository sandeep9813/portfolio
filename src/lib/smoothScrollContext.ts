import { createContext, useContext } from 'react'

export interface ScrollToOptions {
  offset?: number
  immediate?: boolean
}

export interface SmoothScrollContextValue {
  scrollTo: (target: string | number, options?: ScrollToOptions) => void
  lock: () => void
  unlock: () => void
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null)

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext)
  if (!ctx) throw new Error('useSmoothScroll must be used within a SmoothScrollProvider')
  return ctx
}
