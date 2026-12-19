interface MarkProps {
  className?: string
  strokeWidth?: number
}

/** The eight-spoke ember mark used throughout the site. */
export function Mark({ className, strokeWidth = 1.8 }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round">
        <line x1="12" y1="2" x2="12" y2="8.2" />
        <line x1="12" y1="15.8" x2="12" y2="22" />
        <line x1="2" y1="12" x2="8.2" y2="12" />
        <line x1="15.8" y1="12" x2="22" y2="12" />
        <line x1="4.9" y1="4.9" x2="9.3" y2="9.3" />
        <line x1="14.7" y1="14.7" x2="19.1" y2="19.1" />
        <line x1="19.1" y1="4.9" x2="14.7" y2="9.3" />
        <line x1="9.3" y1="14.7" x2="4.9" y2="19.1" />
      </g>
    </svg>
  )
}
