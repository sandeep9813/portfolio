import { gsap } from '@/animations/gsapConfig'
import { fadeUp } from '@/animations/scrollAnimations'
import { createRevealSplit } from '@/animations/textAnimations'
import { PortraitFrame } from '@/components/PortraitFrame'
import { SectionHeading } from '@/components/SectionHeading'
import { about, site } from '@/data/portfolio'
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

    const fades = Array.from(root.querySelectorAll<HTMLElement>('[data-about-fade]'))
    if (fades.length) {
      fadeUp(fades, fades[0], { y: 22, stagger: 0.075, start: 'top 92%' })
    }

    const metaRows = Array.from(root.querySelectorAll<HTMLElement>('[data-about-meta]'))
    if (metaRows.length) {
      fadeUp(metaRows, metaRows[0], { y: 18, stagger: 0.07, duration: 0.85, start: 'top 92%' })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  })

  return (
    <section id="about" aria-label="About" className="relative overflow-x-clip bg-ink py-24 md:py-32 lg:py-40">
      <div ref={scope} className="shell relative">
        <SectionHeading
          label="About"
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
                  {about.interests.map((interest) => (
                    <li
                      key={interest}
                      data-about-fade
                      className="group flex items-baseline gap-3 text-paper/85"
                    >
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
          </div>
        </div>
      </div>
    </section>
  )
}
