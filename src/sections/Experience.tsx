import { drawTimelineLine, fadeUp } from '@/animations/scrollAnimations'
import { ArrowSwap } from '@/components/ArrowSwap'
import { MagneticButton } from '@/components/MagneticButton'
import { RichText } from '@/components/RichText'
import { SectionHeading } from '@/components/SectionHeading'
import {
  certifications,
  experience,
  site,
  type TimelineEntry,
  type TimelineType,
} from '@/data/portfolio'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'
import { cn } from '@/lib/cn'

const typeLabels: Record<TimelineType, string> = {
  work: 'Work',
  milestone: 'Milestone',
  education: 'Education',
}

function TimelineMarker({ type }: { type: TimelineType }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-[5px] flex h-[15px] w-[15px] items-center justify-center"
    >
      {type === 'work' ? (
        <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-ember bg-ink">
          <span className="h-1 w-1 rounded-full bg-ember" />
        </span>
      ) : type === 'milestone' ? (
        <span className="h-2.5 w-2.5 rotate-45 border border-ember bg-ember/30" />
      ) : (
        <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full border border-paper/45 bg-ink">
          <span className="h-1 w-1 rounded-full bg-paper/70" />
        </span>
      )}
    </span>
  )
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const isMilestone = entry.type === 'milestone'
  return (
    <li data-timeline-item className="relative pb-12 pl-10 last:pb-0 md:pb-14 md:pl-14">
      <TimelineMarker type={entry.type} />

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.04em]">
        <span className={cn(isMilestone ? 'text-ember' : entry.type === 'work' ? 'text-paper' : 'text-mist')}>
          {entry.period}
        </span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-paper/25" />
        <span className="text-ash">{typeLabels[entry.type]}</span>
      </div>

      <h3 className="mt-3 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] font-normal leading-[1.05] tracking-[-0.015em] text-paper">
        {entry.role}
      </h3>
      <p className="mt-2 font-serif text-[1.22rem] italic leading-snug text-mist">
        {entry.organization}
      </p>
      <p className="mt-3 max-w-xl font-sans text-[0.95rem] leading-[1.7] text-mist/85">
        {entry.description}
      </p>

      {entry.tags?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
          {entry.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-paper/12 px-3 py-1.5 font-sans text-xs font-medium text-paper/65"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  )
}

export function Experience() {
  const scope = useGSAPAnimation<HTMLDivElement>((root) => {
    const cleanups: Array<() => void> = []

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-timeline-item]'))
    items.forEach((item) => {
      fadeUp(item, item, { y: 34, duration: 0.95, start: 'top 86%' })
    })

    const timeline = root.querySelector<HTMLElement>('[data-timeline]')
    const line = root.querySelector<HTMLElement>('[data-timeline-line]')
    if (timeline && line) {
      const draw = drawTimelineLine(line, timeline)
      cleanups.push(() => draw.kill())
    }

    const aside = root.querySelector<HTMLElement>('[data-exp-aside]')
    if (aside) fadeUp(aside, aside, { y: 16, duration: 0.8, start: 'top 92%' })

    return () => cleanups.forEach((cleanup) => cleanup())
  })

  return (
    <section
      id="experience"
      aria-label="Experience"
      className="relative overflow-x-clip bg-ink py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[15vmin] bottom-0 h-[60vmin] w-[60vmin] rounded-full opacity-70"
        style={{ background: 'var(--glow-experience)' }}
      />

      <div ref={scope} className="shell relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              layout="stack"
              index="04"
              label="Experience"
              meta="The path so far"
              title="The path so *far*."
              lead="A timeline of the places, projects and turning points that shaped how I build — from first principles to production."
              titleSize="md"
            />
            <div
              data-exp-aside
              className="mt-10 hidden border-t border-paper/10 pt-5 lg:block"
            >
              <p className="flex items-center gap-3 font-sans text-xs text-mist">
                <span className="status-dot" aria-hidden="true" />
                {site.availability}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ash">
                Every role has been a lesson in shipping with intent — the next one is
                waiting to be written.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div data-timeline className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[7px] top-3 w-px bg-paper/10"
            />
            <span
              data-timeline-line
              aria-hidden="true"
              className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-ember"
            />

            <ol className="relative">
              {experience.map((entry) => (
                <TimelineItem key={`${entry.period}-${entry.role}`} entry={entry} />
              ))}

              <li data-timeline-item className="relative pl-10 md:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[1.35rem] flex h-[15px] w-[15px] items-center justify-center"
                >
                  <span className="status-dot" />
                </span>
                <div className="glass flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
                  <div>
                    <p className="font-serif text-[1.2rem] italic leading-none text-ember">Next</p>
                    <p className="mt-3 max-w-sm font-serif text-[clamp(1.75rem,2.8vw,2.4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-paper">
                      <RichText text="The next chapter is *unwritten*." />
                    </p>
                  </div>
                  <MagneticButton
                    href="#contact"
                    variant="outline"
                    size="sm"
                    icon={<ArrowSwap className="h-3.5 w-3.5" />}
                  >
                    Say hello
                  </MagneticButton>
                </div>
              </li>
            </ol>
          </div>

          {certifications.length > 0 ? (
            <div data-exp-certs className="mt-12 border-t border-paper/10 pt-6">
              <p className="font-serif text-[1.2rem] italic leading-none text-paper/80">Certifications</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {certifications.map((cert) => {
                  const content = (
                    <>
                      <span className="text-paper/90">{cert.label}</span>
                      <span className="text-ash">
                        {' '}
                        — {cert.issuer}, {cert.year}
                      </span>
                    </>
                  )
                  return (
                    <li
                      key={`${cert.label}-${cert.year}`}
                      className="rounded-full border border-paper/12 px-3.5 py-2 font-sans text-xs font-medium"
                    >
                      {cert.href ? (
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="transition-colors hover:text-paper"
                          aria-label={`${cert.label} by ${cert.issuer} (opens in a new tab)`}
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
