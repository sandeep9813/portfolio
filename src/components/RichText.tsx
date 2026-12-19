import { Fragment } from 'react'

interface RichTextProps {
  /** Wrap words in *asterisks* to render them as the italic serif accent. */
  text: string
  emClassName?: string
  className?: string
}

export function RichText({ text, emClassName = 'section-title-em', className }: RichTextProps) {
  const segments = text.split('*')

  return (
    <span className={className}>
      {segments.map((segment, index) =>
        index % 2 === 1 ? (
          <em key={index} className={emClassName}>
            {segment}
          </em>
        ) : (
          <Fragment key={index}>{segment}</Fragment>
        ),
      )}
    </span>
  )
}
