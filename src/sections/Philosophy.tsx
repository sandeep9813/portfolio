import { fadeUp } from '@/animations/scrollAnimations'
import { createRevealSplit } from '@/animations/textAnimations'
import { Mark } from '@/components/Mark'
import { RichText } from '@/components/RichText'
import { SectionHeading } from '@/components/SectionHeading'
import { philosophy } from '@/data/portfolio'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'

export function Philosophy() {
  const scope = useGSAPAnimation<HTMLDivElement>((root) => {
    const cleanups: Array<() => void> = []

    const statement = root.querySelector<HTMLElement>('[data-phil-statement]')
    if (statement) {
      cleanups.push(
        createRevealSplit(statement, {
          type: 'lines',
          start: 'top 82%',
          stagger: 0.1,
          duration: 1.15,
        }),
      )
    }

    const intro = Array.from(root.querySelectorAll<HTMLElement>('[data-phil-intro]'))
    if (intro.length) {
      fadeUp(intro, intro[0], { y: 22, stagger: 0.08, duration: 0.9, start: 'top 76%' })
    }

    const principles = Array.from(root.querySelectorAll<HTMLElement>('[data-phil-principle]'))
    if (principles.length) {
      fadeUp(principles, principles[0], {
        y: 34,
        stagger: 0.12,
        duration: 0.95,
        start: 'top 82%',
      })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  })

  return (
    <section
      id="philosophy"
      aria-label="Philosophy"
      className="relative overflow-hidden border-y border-paper/10 bg-coal py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[20vmin] top-[20%] h-[65vmin] w-[65vmin] rounded-full opacity-80"
        style={{ background: 'var(--glow-philosophy)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[16vmin] top-1/2 -translate-y-1/2 text-paper/[0.035]"
      >
        <Mark
          className="h-[72vmin] w-[72vmin] animate-spin-slower [&>circle:last-child]:opacity-20"
          strokeWidth={0.6}
        />
      </div>

      <div ref={scope} className="shell relative">
        <SectionHeading index="05" label="Philosophy" meta="Operating principles" />

        <div className="mt-16 md:mt-24 lg:mt-28">
          <p
            data-phil-intro
            className="flex items-center gap-3 font-serif text-[1.25rem] italic leading-none text-ember"
          >
            <span aria-hidden="true" className="h-px w-8 bg-ember/70" />
            The short version
          </p>

          <div className="mt-6 max-w-5xl overflow-hidden pb-1 md:mt-8">
            <blockquote
              data-phil-statement
              className="font-serif text-[clamp(2.75rem,6.2vw,6rem)] font-normal leading-[0.98] tracking-[-0.025em] text-paper text-balance"
            >
              <RichText text={philosophy.statement} />
            </blockquote>
          </div>

          <p
            data-phil-intro
            className="mt-7 max-w-xl font-sans text-base leading-[1.75] text-mist md:mt-9 md:text-[1.125rem]"
          >
            {philosophy.body}
          </p>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-10 md:mt-24 md:grid-cols-3">
          {philosophy.principles.map((principle) => (
            <article
              key={principle.index}
              data-phil-principle
              className="group border-t border-paper/12 pt-6"
            >
              <span className="font-mono text-[10px] tracking-[0.04em] text-ember">
                {principle.index}
              </span>
              <h3 className="mt-5 font-sans text-[1.35rem] font-medium leading-[1.2] tracking-[-0.015em] text-paper md:text-[1.5rem]">
                <RichText text={principle.title} />
              </h3>
              <p className="mt-3 max-w-xs font-sans text-[0.95rem] leading-relaxed text-mist/85">
                {principle.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
