import { useState } from 'react'
import { ScrollTrigger } from '@/animations/gsapConfig'
import { fadeUp } from '@/animations/scrollAnimations'
import { ProjectCard } from '@/components/ProjectCard'
import { SectionHeading } from '@/components/SectionHeading'
import { projects } from '@/data/projects'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'
import { cn } from '@/lib/cn'
import { useSmoothScroll } from '@/lib/smoothScrollContext'

export function Projects() {
  const [active, setActive] = useState(0)
  const { scrollTo } = useSmoothScroll()

  const scope = useGSAPAnimation<HTMLDivElement>((root) => {
    const indexBar = root.querySelector<HTMLElement>('[data-project-index]')
    if (indexBar) {
      fadeUp(indexBar, indexBar, { y: 22, duration: 0.85, start: 'top 90%' })
    }

    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-project-card]'))
    const triggers = cards.map((card, index) =>
      ScrollTrigger.create({
        trigger: card,
        start: 'top 46%',
        end: 'bottom 46%',
        onToggle: (self) => {
          if (self.isActive) setActive(index)
        },
      }),
    )

    return () => triggers.forEach((trigger) => trigger.kill())
  })

  const jumpToProject = (index: number, id: string) => {
    setActive(index)
    scrollTo(`#project-${id}`, { offset: -84 })
  }

  return (
    <section
      id="projects"
      aria-label="Selected work"
      className="relative overflow-x-clip bg-ink py-24 md:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-[70vmin] w-[70vmin] translate-x-1/3 rounded-full opacity-70"
        style={{ background: 'var(--glow-projects-a)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[20vmin] bottom-1/4 h-[60vmin] w-[60vmin] rounded-full opacity-60"
        style={{ background: 'var(--glow-projects-b)' }}
      />

      <div ref={scope} className="shell relative">
        <SectionHeading
          index="03"
          label="Selected work"
          meta="Projects & experiments"
          title="Selected *work*, built to be *felt*."
          lead="A selection of real projects — full-stack products, machine learning experiments and focused web apps, each built end to end with an eye for the details."
        />

        <div
          data-project-index
          className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between md:mt-14"
        >
          <nav aria-label="Project index" className="flex flex-wrap items-center gap-2.5">
            {projects.map((project, index) => {
              const isActive = active === index
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => jumpToProject(index, project.id)}
                  aria-label={`Jump to project ${project.index}: ${project.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs font-medium tracking-[-0.005em] transition-all duration-500 ease-expo',
                    isActive
                      ? 'border-ember bg-ember text-ink'
                      : 'border-paper/15 text-mist hover:border-paper/45 hover:text-paper',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[10px] tracking-[0.04em]',
                      isActive ? 'text-ink/65' : 'text-ember',
                    )}
                  >
                    {project.index}
                  </span>
                  {project.title}
                </button>
              )
            })}
          </nav>
          <p className="font-mono text-[10px] tracking-[0.04em] text-ash">
            {String(projects.length).padStart(2, '0')} selected projects — 2026
          </p>
        </div>

        <div className="mt-8 md:mt-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} position={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
