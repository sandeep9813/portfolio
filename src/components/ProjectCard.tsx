import { gsap } from '@/animations/gsapConfig'
import { fadeUp } from '@/animations/scrollAnimations'
import { createRevealSplit } from '@/animations/textAnimations'
import { ArrowSwap } from '@/components/ArrowSwap'
import { GithubIcon } from '@/components/BrandIcons'
import { ProjectVisual } from '@/components/ProjectVisual'
import type { Project } from '@/data/projects'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'
import { cn } from '@/lib/cn'

interface ProjectCardProps {
  project: Project
  position: number
}

export function ProjectCard({ project, position }: ProjectCardProps) {
  const reversed = position % 2 === 1

  const scope = useGSAPAnimation<HTMLElement>((root) => {
    const cleanups: Array<() => void> = []

    const title = root.querySelector<HTMLElement>('[data-project-title]')
    if (title) {
      cleanups.push(
        createRevealSplit(title, {
          type: 'lines',
          start: 'top 88%',
          stagger: 0.09,
          duration: 1.1,
        }),
      )
    }

    const fades = Array.from(root.querySelectorAll<HTMLElement>('[data-project-fade]'))
    if (fades.length) {
      fadeUp(fades, root, { y: 26, stagger: 0.07, duration: 0.9, start: 'top 78%' })
    }

    const visual = root.querySelector<HTMLElement>('[data-project-visual]')
    if (visual) {
      const visualInner = root.querySelector<HTMLElement>('[data-visual-root]')
      const reveal = gsap.timeline({
        scrollTrigger: { trigger: visual, start: 'top 86%', once: true },
      })
      reveal.fromTo(
        visual,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 1.35, ease: 'expo.inOut' },
      )
      if (visualInner) {
        reveal.fromTo(
          visualInner,
          { scale: 1.16 },
          { scale: 1, duration: 1.65, ease: 'expo.out', clearProps: 'transform' },
          0.14,
        )
      }
      cleanups.push(() => reveal.kill())
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  })

  return (
    <article
      id={`project-${project.id}`}
      ref={scope}
      data-project-card
      aria-labelledby={`project-title-${project.id}`}
      className="group/card relative border-t border-paper/10 py-14 md:py-20 lg:py-24"
    >
      <div className="grid gap-9 lg:grid-cols-12 lg:gap-8 xl:gap-10">
        <div
          className={cn(
            'flex flex-col lg:col-span-4',
            reversed ? 'lg:order-2 lg:col-start-9' : 'lg:order-1 lg:col-start-1',
          )}
        >
          <div className="lg:sticky lg:top-28">
            <div
              data-project-fade
              className="flex items-center justify-between gap-3 border-b border-paper/10 pb-4 text-mist"
            >
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.04em] text-paper/90">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-ember" />
                {project.index}
              </span>
              <span className="font-sans text-xs">{project.category}</span>
              <span className="font-mono text-[10px] tracking-[0.04em] text-ash">{project.year}</span>
            </div>

            <div className="mt-6 overflow-hidden pb-1">
              <h3
                id={`project-title-${project.id}`}
                data-project-title
                className="font-serif text-[clamp(2.9rem,5.4vw,5.2rem)] leading-[0.96] tracking-[-0.025em] text-paper"
              >
                {project.title}
              </h3>
            </div>

            <p data-project-fade className="mt-5 max-w-md text-[1rem] leading-[1.7] text-mist md:text-[1.05rem]">
              {project.description}
            </p>

            <ul data-project-fade className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-paper/12 px-3 py-1.5 font-sans text-xs font-medium text-paper/70 transition-colors duration-300 hover:border-ember/60 hover:text-paper"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div data-project-fade className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group link-line font-sans text-[0.9375rem] font-medium text-paper"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                >
                  Live demo
                  <ArrowSwap className="ml-2.5 h-3.5 w-3.5" />
                </a>
              ) : null}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group link-line font-sans text-[0.9375rem] font-medium text-mist transition-colors duration-300 hover:text-paper"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              >
                <GithubIcon className="mr-2 h-3.5 w-3.5" />
                GitHub
              </a>
            </div>

            <div
              data-project-fade
              className="mt-8 hidden items-center gap-3 font-mono text-[10px] tracking-[0.04em] text-ash lg:flex"
            >
              <span aria-hidden="true" className="h-px w-8 bg-paper/20" />
              {project.status}
            </div>
          </div>
        </div>

        <div
          className={cn(
            'lg:col-span-7',
            reversed ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-6',
          )}
        >
          <a
            href={project.liveUrl ?? project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor="view"
            data-cursor-label={project.liveUrl ? 'View live' : 'View repo'}
            aria-label={
              project.liveUrl
                ? `Open ${project.title} (opens in a new tab)`
                : `Open ${project.title} source code on GitHub (opens in a new tab)`
            }
            className="pv theme-panel relative block aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-paper/10 bg-graphite sm:rounded-[2rem]"
          >
            <div data-project-visual className="absolute inset-0">
              <ProjectVisual
                variant={project.visual}
                index={project.index}
                year={project.year}
                status={project.status}
                title={project.title}
                image={project.image}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5] rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(232,241,255,0.07)]"
            />
          </a>

          <div
            data-project-fade
            className="mt-4 flex items-center justify-between gap-4 font-sans text-xs text-ash"
          >
            <span>{project.category}</span>
            <span className="hidden font-serif text-sm italic sm:inline">Hover to explore</span>
          </div>
        </div>
      </div>
    </article>
  )
}
