import { type ReactNode } from 'react'
import { fadeUp } from '@/animations/scrollAnimations'
import { createRevealSplit } from '@/animations/textAnimations'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'
import { cn } from '@/lib/cn'
import { Mark } from './Mark'
import { RichText } from './RichText'

type TitleSize = 'xl' | 'lg' | 'md'
type TitleFont = 'serif' | 'sans'

interface SectionHeadingProps {
  index: string
  label: string
  title?: string
  lead?: string
  meta?: ReactNode
  className?: string
  titleClassName?: string
  leadClassName?: string
  layout?: 'split' | 'stack'
  titleSize?: TitleSize
  titleFont?: TitleFont
}

const titleSizes: Record<TitleSize, string> = {
  xl: 'text-[clamp(2.8rem,6.2vw,6.3rem)]',
  lg: 'text-[clamp(2.5rem,4.9vw,4.9rem)]',
  md: 'text-[clamp(2.1rem,3.6vw,3.3rem)]',
}

const titleFonts: Record<TitleFont, string> = {
  serif: 'font-serif font-normal leading-[0.98] tracking-[-0.025em]',
  sans: 'font-sans font-medium leading-[1.03] tracking-[-0.04em]',
}

export function SectionHeading({
  index,
  label,
  title,
  lead,
  meta,
  className,
  titleClassName,
  leadClassName,
  layout = 'split',
  titleSize = layout === 'stack' ? 'lg' : 'xl',
  titleFont = 'serif',
}: SectionHeadingProps) {
  const scope = useGSAPAnimation<HTMLElement>((root) => {
    const cleanups: Array<() => void> = []
    const labelEl = root.querySelector<HTMLElement>('[data-sh-label]')
    if (labelEl) {
      fadeUp(labelEl, labelEl, { y: 14, duration: 0.75, start: 'top 94%' })
    }
    const titleEl = root.querySelector<HTMLElement>('[data-sh-title]')
    if (titleEl) {
      cleanups.push(createRevealSplit(titleEl, { type: 'lines', start: 'top 88%' }))
    }
    const leadEl = root.querySelector<HTMLElement>('[data-sh-lead]')
    if (leadEl) {
      fadeUp(leadEl, root, { y: 24, duration: 0.9, delay: 0.2, start: 'top 86%' })
    }
    return () => cleanups.forEach((cleanup) => cleanup())
  })

  const titleEl = title ? (
    <h2
      data-sh-title
      className={cn(
        'text-paper text-balance',
        titleFonts[titleFont],
        titleSizes[titleSize],
        layout === 'split' && (lead ? 'lg:col-span-8' : 'lg:col-span-9'),
        titleClassName,
      )}
    >
      <RichText text={title} />
    </h2>
  ) : null

  const leadEl = lead ? (
    <p
      data-sh-lead
      className={cn(
        'text-[0.975rem] leading-[1.7] text-mist md:text-[1.05rem]',
        layout === 'split'
          ? 'max-w-md lg:col-span-4 lg:justify-self-end lg:pb-1.5'
          : 'mt-5 max-w-xl md:mt-6',
        leadClassName,
      )}
    >
      {lead}
    </p>
  ) : null

  return (
    <header ref={scope} className={cn('w-full', className)}>
      <div
        data-sh-label
        className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-paper/12 pt-4"
      >
        <Mark className="h-3.5 w-3.5 shrink-0 animate-spin-slow text-ember" strokeWidth={2.2} />
        <span className="font-mono text-[10px] tracking-[0.06em] text-ember">{index}</span>
        <span aria-hidden="true" className="h-px w-5 bg-paper/20" />
        <span className="font-serif text-[1.3rem] italic leading-none text-paper/90">{label}</span>
        {meta ? (
          <span className="ml-auto hidden font-sans text-xs text-ash sm:inline">{meta}</span>
        ) : null}
      </div>

      {title || lead ? (
        layout === 'stack' ? (
          <div className="mt-8 md:mt-10">
            {titleEl}
            {leadEl}
          </div>
        ) : (
          <div className="mt-8 grid gap-7 md:mt-11 lg:grid-cols-12 lg:items-end lg:gap-10">
            {titleEl}
            {leadEl}
          </div>
        )
      ) : null}
    </header>
  )
}
