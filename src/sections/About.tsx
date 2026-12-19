import { gsap } from '@/animations/gsapConfig'
import { countUp, fadeUp } from '@/animations/scrollAnimations'
import { createRevealSplit } from '@/animations/textAnimations'
import { PortraitFrame } from '@/components/PortraitFrame'
import { SectionHeading } from '@/components/SectionHeading'
import { about, site, stats } from '@/data/portfolio'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'

export function About() {
  const scope = useGSAPAnimation<HTMLDivElement>((root) => {
    const cleanups: Array<() => void> = []

    root.querySelectorAll<HTMLElement>('[data-about-paragraph]').forEach((paragraph, index) => {
      cleanups.push(
        createRevealSplit(paragraph, {
          type: 'lines',
          start: 'top 88%',
          stagger: 0.09,
          delay: index === 0 ? 0.05 : 0,
        }),
      )
    })

    const portraitFrame = root.querySelector<HTMLElement>('[data-portrait-frame]')
    const portraitArt = root.querySelector<HTMLElement>('[data-portrait-art]')
    if (portraitFrame && portraitArt) {
      const reveal = gsap.timeline({
        scrollTrigger: { trigger: portraitFrame, start: 'top 84%', once: true },
      })
      reveal
        .fromTo(portraitFrame, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.35, ease: 'expo.inOut' })
        .fromTo(portraitArt, { scale: 1.18 }, { scale: 1, duration: 1.7, ease: 'expo.out' }, 0.14)

      gsap.to(portraitArt, {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: { trigger: portraitFrame, start: 'top bottom', end: 'bottom top', scrub: true },
      })

      cleanups.push(() => reveal.kill())
    }

    const caption = root.querySelector<HTMLElement>('[data-portrait-caption]')
    if (caption) fadeUp(caption, caption, { y: 16, duration: 0.8, start: 'top 96%' })

    const fades = Array.from(root.querySelectorAll<HTMLElement>('[data-about-fade]'))
    if (fades.length) {
      fadeUp(fades, fades[0], { y: 22, stagger: 0.075, start: 'top 92%' })
    }

    const metaRows = Array.from(root.querySelectorAll<HTMLElement>('[data-about-meta]'))
    if (metaRows.length) {
      fadeUp(metaRows, metaRows[0], { y: 18, stagger: 0.07, duration: 0.85, start: 'top 92%' })
    }

    root.querySelectorAll<HTMLElement>('[data-stat]').forEach((stat) => {
      const number = stat.querySelector<HTMLElement>('[data-stat-number]')
      if (!number) return
      const value = Number(stat.dataset.value ?? '0')
      countUp(number, value, stat, {
        duration: 1.9,
        format: (current) => String(Math.round(current)).padStart(2, '0'),
      })
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  })

  return (
    <section id="about" aria-label="About" className="relative overflow-x-clip bg-ink py-24 md:py-32 lg:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[65vmin] w-[65vmin] translate-x-1/3 rounded-full opacity-70"
        style={{ background: 'var(--glow-about)' }}
      />

      <div ref={scope} className="shell relative">
        <SectionHeading
          index="01"
          label="About"
          meta="Who's behind the pixels"
          title={about.title}
        />

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <PortraitFrame />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-6">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  data-about-paragraph
                  className={
                    index === 0
                      ? 'font-sans text-[1.22rem] leading-[1.45] tracking-[-0.012em] text-paper/90 md:text-[1.5rem] md:leading-[1.4]'
                      : 'font-sans text-base leading-[1.75] text-mist md:text-[1.0625rem]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 grid gap-10 border-t border-paper/10 pt-8 sm:grid-cols-2 md:mt-16 md:gap-8">
              <div>
                <p className="font-serif text-[1.2rem] italic leading-none text-paper/80">
                  Currently exploring
                </p>
                <ul className="mt-5 space-y-3">
                  {about.interests.map((interest, index) => (
                    <li
                      key={interest}
                      data-about-fade
                      className="group flex items-baseline gap-3 text-paper/85"
                    >
                      <span className="font-mono text-[10px] tracking-[0.04em] text-ember">
                        0{index + 1}
                      </span>
                      <span className="font-sans text-[0.975rem] transition-transform duration-500 ease-expo group-hover:translate-x-1.5 md:text-[1.05rem]">
                        {interest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-serif text-[1.2rem] italic leading-none text-paper/80">
                  The short version
                </p>
                <dl className="mt-5 space-y-3.5 text-sm">
                  <div data-about-meta className="flex items-start justify-between gap-4 border-b border-paper/10 pb-3">
                    <dt className="font-sans text-xs text-ash">Role</dt>
                    <dd className="text-right text-paper/85">Full-Stack Developer</dd>
                  </div>
                  <div data-about-meta className="flex items-start justify-between gap-4 border-b border-paper/10 pb-3">
                    <dt className="font-sans text-xs text-ash">Focus</dt>
                    <dd className="text-right text-paper/85">Product · Motion · Web</dd>
                  </div>
                  <div data-about-meta className="flex items-start justify-between gap-4 border-b border-paper/10 pb-3">
                    <dt className="font-sans text-xs text-ash">Based in</dt>
                    <dd className="text-right text-paper/85">{site.location}</dd>
                  </div>
                  <div data-about-meta className="flex items-start justify-between gap-4">
                    <dt className="font-sans text-xs text-ash">Status</dt>
                    <dd className="flex items-center justify-end gap-2 text-right text-paper/85">
                      <span className="status-dot" aria-hidden="true" />
                      Open to work
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-paper/10 pt-8 md:mt-16 md:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} data-stat data-value={stat.value} className="group">
                  <span
                    data-stat-number
                    className="stat-number block text-[clamp(3rem,6.2vw,5.5rem)] text-paper transition-colors duration-500 group-hover:text-ember"
                  >
                    {String(stat.value).padStart(2, '0')}
                  </span>
                  <p className="mt-3 max-w-[11rem] font-sans text-xs leading-snug text-mist">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
