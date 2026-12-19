import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'

interface ArrowSwapProps {
  className?: string
  strokeWidth?: number
}

/** Arrow that slides out and back in on hover of a parent `.group` or `.group/link`. */
export function ArrowSwap({ className, strokeWidth = 1.6 }: ArrowSwapProps) {
  return (
    <span className={cn('relative inline-flex h-[1em] w-[1em] shrink-0 overflow-hidden', className)} aria-hidden="true">
      <ArrowUpRight
        strokeWidth={strokeWidth}
        className="h-full w-full transition-transform duration-500 ease-expo group-hover:translate-x-[140%] group-hover:-translate-y-[140%] group-hover/link:translate-x-[140%] group-hover/link:-translate-y-[140%]"
      />
      <ArrowUpRight
        strokeWidth={strokeWidth}
        className="absolute inset-0 h-full w-full -translate-x-[140%] translate-y-[140%] transition-transform duration-500 ease-expo group-hover:translate-x-0 group-hover:translate-y-0 group-hover/link:translate-x-0 group-hover/link:translate-y-0"
      />
    </span>
  )
}
