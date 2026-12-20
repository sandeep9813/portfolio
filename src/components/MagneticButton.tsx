import { useGSAP } from '@gsap/react'
import { useRef, type MouseEvent, type ReactNode } from 'react'
import { gsap } from '@/animations/gsapConfig'
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import { useSmoothScroll } from '@/lib/smoothScrollContext'

type Variant = 'solid' | 'ember' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface MagneticButtonProps {
  children: ReactNode
  href?: string
  onClick?: (event: MouseEvent<HTMLElement>) => void
  variant?: Variant
  size?: Size
  className?: string
  external?: boolean
  ariaLabel?: string
  strength?: number
  icon?: ReactNode
}

const base =
  'group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium leading-none tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow] duration-500 ease-expo will-change-transform'

const variantClasses: Record<Variant, string> = {
  solid: 'bg-paper text-ink hover:bg-ember hover:shadow-[0_0_46px_-10px_rgba(77,155,255,0.65)]',
  ember: 'bg-ember text-ink hover:bg-paper hover:shadow-[0_0_46px_-10px_rgba(232,241,255,0.45)]',
  outline:
    'border border-paper/20 text-paper hover:border-paper/65 hover:bg-paper/[0.05]',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2.5 text-[0.8125rem]',
  md: 'px-6 py-3.5 text-sm',
  lg: 'px-7 py-4 text-[0.9375rem] sm:px-8 sm:py-[1.05rem] sm:text-base',
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'solid',
  size = 'md',
  className,
  external = false,
  ariaLabel,
  strength = 0.22,
  icon,
}: MagneticButtonProps) {
  const elementRef = useRef<HTMLElement | null>(null)
  const quickX = useRef<((value: number) => void) | null>(null)
  const quickY = useRef<((value: number) => void) | null>(null)
  const finePointer = useFinePointer()
  const reduced = useReducedMotion()
  const magnetic = finePointer && !reduced
  const { scrollTo } = useSmoothScroll()

  useGSAP(
    () => {
      if (!magnetic || !elementRef.current) return
      quickX.current = gsap.quickTo(elementRef.current, 'x', { duration: 0.6, ease: 'power3.out' })
      quickY.current = gsap.quickTo(elementRef.current, 'y', { duration: 0.6, ease: 'power3.out' })
    },
    { dependencies: [magnetic] },
  )

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (!magnetic || !elementRef.current) return
    const rect = elementRef.current.getBoundingClientRect()
    const relX = event.clientX - (rect.left + rect.width / 2)
    const relY = event.clientY - (rect.top + rect.height / 2)
    quickX.current?.(relX * strength)
    quickY.current?.(relY * strength)
  }

  const handleLeave = () => {
    if (!magnetic || !elementRef.current) return
    quickX.current?.(0)
    quickY.current?.(0)
    gsap.to(elementRef.current, { x: 0, y: 0, duration: 0.85, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' })
  }

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (href?.startsWith('#')) {
      event.preventDefault()
      scrollTo(href)
    }
    onClick?.(event)
  }

  const classes = cn(base, variantClasses[variant], sizeClasses[size], className)
  const motionProps = {
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
  }

  if (href) {
    const isExternal = external || /^https?:\/\//.test(href) || href.startsWith('mailto:')
    return (
      <a
        ref={(node) => {
          elementRef.current = node
        }}
        href={href}
        aria-label={ariaLabel}
        className={classes}
        onClick={handleClick}
        {...(isExternal && href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...motionProps}
      >
        <span>{children}</span>
        {icon}
      </a>
    )
  }

  return (
    <button
      ref={(node) => {
        elementRef.current = node
      }}
      type="button"
      aria-label={ariaLabel}
      className={classes}
      onClick={handleClick}
      {...motionProps}
    >
      <span>{children}</span>
      {icon}
    </button>
  )
}
