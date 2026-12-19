import { Phone } from 'lucide-react'
import { fadeUp } from '@/animations/scrollAnimations'
import { ArrowSwap } from '@/components/ArrowSwap'
import { SocialIcon } from '@/components/BrandIcons'
import { MagneticButton } from '@/components/MagneticButton'
import { Mark } from '@/components/Mark'
import { RichText } from '@/components/RichText'
import { contact, site, socials } from '@/data/portfolio'
import { gsap } from '@/animations/gsapConfig'
import { useGSAPAnimation } from '@/hooks/useGSAPAnimation'

const headingTokens = contact.heading.trim().split(/\s+/)
const headingLines =
  headingTokens.length > 3
    ? [headingTokens.slice(0, 3).join(' '), headingTokens.slice(3).join(' ')]
    : [contact.heading]

export function Contact() {
  const scope = useGSAPAnimation<HTMLDivElement>((root) => {
    const cleanups: Array<() => void> = []

    const label = root.querySelector<HTMLElement>('[data-contact-label]')
    if (label) fadeUp(label, label, { y: 14, duration: 0.75, start: 'top 94%' })

    const heading = root.querySelector<HTMLElement>('[data-contact-heading]')
    const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-contact-line]'))
    if (heading && lines.length) {
      const tween = gsap.from(lines, {
        yPercent: 118,
        duration: 1.3,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
      })
      cleanups.push(() => tween.kill())
    }

    const details = root.querySelector<HTMLElement>('[data-contact-details]')
    const fades = Array.from(root.querySelectorAll<HTMLElement>('[data-contact-fade]'))
    if (details && fades.length) {
      fadeUp(fades, details, { y: 26, stagger: 0.09, duration: 0.9, start: 'top 88%' })
    }

    return () => cleanups.forEach((cleanup) => cleanup())
  })

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden bg-ink pb-24 pt-24 md:pb-32 md:pt-32 lg:pb-36 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[34vmin] left-1/2 h-[92vmin] w-[130vmin] -translate-x-1/2 rounded-[50%]"
        style={{ background: 'var(--glow-contact)' }}
      />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_at_bottom,#000,transparent_72%)]"
      />

      <div ref={scope} className="shell relative">
        <div
          data-contact-label
          className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-paper/12 pt-4"
        >
          <Mark className="h-3.5 w-3.5 animate-spin-slow text-ember" strokeWidth={2.2} />
          <span className="font-mono text-[10px] tracking-[0.06em] text-ember">06</span>
          <span aria-hidden="true" className="h-px w-5 bg-paper/20" />
          <span className="font-serif text-[1.3rem] italic leading-none text-paper/90">Contact</span>
          <span className="ml-auto hidden font-sans text-xs text-ash sm:inline">{site.location}</span>
        </div>

        <h2
          data-contact-heading
          aria-label={contact.heading.replace(/\*/g, '')}
          className="mt-12 font-serif text-[clamp(2.85rem,8.8vw,8.6rem)] font-normal leading-[0.96] tracking-[-0.028em] text-paper md:mt-16"
        >
          {headingLines.map((line, index) => (
            <span
              key={line}
              className={
                index === 1
                  ? 'block -my-[0.12em] overflow-hidden py-[0.12em] md:pl-[24%]'
                  : 'block -my-[0.12em] overflow-hidden py-[0.12em]'
              }
            >
              <span
                data-contact-line
                className={
                  index === 1
                    ? 'block pl-[0.05em] pr-[0.06em] italic will-change-transform'
                    : 'block pr-[0.04em] will-change-transform'
                }
              >
                <RichText text={line} />
              </span>
            </span>
          ))}
        </h2>

        <div
          data-contact-details
          className="mt-12 grid gap-12 border-t border-paper/10 pt-9 md:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-6">
            <p
              data-contact-fade
              className="max-w-md font-sans text-[1.125rem] leading-[1.65] text-paper/90 md:text-[1.35rem] md:leading-[1.52]"
            >
              {contact.message}
            </p>
            <p data-contact-fade className="mt-5 max-w-sm font-sans text-[0.95rem] leading-[1.7] text-mist/80">
              {contact.prompt}
            </p>
            <div data-contact-fade className="mt-9">
              <MagneticButton
                href={`mailto:${site.email}`}
                variant="solid"
                size="lg"
                icon={<ArrowSwap className="h-4 w-4" />}
                ariaLabel={`Email ${site.name} to start a project conversation`}
              >
                {contact.cta}
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div data-contact-fade>
              <p className="font-serif text-[1.2rem] italic leading-none text-paper/80">
                Prefer a direct line
              </p>
              <a
                href={`mailto:${site.email}`}
                className="link-line mt-4 inline-block break-all font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] italic leading-tight text-paper transition-colors duration-300 hover:text-ember"
              >
                {site.email}
              </a>
              {site.phone ? (
                <a
                  href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}
                  aria-label={`Call ${site.name} at ${site.phone}`}
                  className="link-line mt-3 flex w-fit items-center gap-2 font-sans text-[0.95rem] font-medium text-mist transition-colors duration-300 hover:text-paper"
                >
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 text-ember" strokeWidth={1.8} />
                  {site.phone}
                </a>
              ) : null}
            </div>

            <ul data-contact-fade className="mt-9">
              {socials.map((social) => (
                <li key={social.label} className="border-t border-paper/10 last:border-b">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="group flex items-center justify-between gap-4 py-4 font-sans text-[0.9375rem] font-medium text-mist transition-colors duration-300 hover:text-paper"
                  >
                    <span className="flex items-center gap-3">
                      <SocialIcon
                        label={social.label}
                        className="h-4 w-4 text-paper/65 transition-colors duration-300 group-hover:text-ember"
                      />
                      {social.label}
                    </span>
                    <span className="flex items-center gap-3 font-mono text-[10px] tracking-[0.04em] text-ash transition-colors duration-300 group-hover:text-paper/80">
                      {social.handle}
                      <ArrowSwap className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p
              data-contact-fade
              className="mt-8 flex items-center gap-2.5 font-sans text-xs text-mist/80"
            >
              <span className="status-dot" aria-hidden="true" />
              {site.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
