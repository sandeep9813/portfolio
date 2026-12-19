import { type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface MarqueeProps {
  children: ReactNode
  reverse?: boolean
  slow?: boolean
  duration?: number
  className?: string
}

/** Decorative infinite marquee — content is duplicated for a seamless loop. */
export function Marquee({ children, reverse = false, slow = false, duration, className }: MarqueeProps) {
  return (
    <div className={cn('marquee-wrap edge-fade', className)} aria-hidden="true">
      <div
        className={cn('marquee', reverse && 'marquee--reverse', slow && 'marquee--slow')}
        style={duration ? ({ '--marquee-duration': `${duration}s` } as CSSProperties) : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  )
}
