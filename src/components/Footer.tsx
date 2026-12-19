import { ArrowUp } from 'lucide-react'
import { ArrowSwap } from '@/components/ArrowSwap'
import { currentYear, site, socials } from '@/data/portfolio'
import { useSmoothScroll } from '@/lib/smoothScrollContext'

export function Footer() {
  const year = currentYear
  const { scrollTo } = useSmoothScroll()

  return (
    <footer
      aria-label="Footer"
      className="site-footer theme-panel relative overflow-hidden border-t border-paper/10 bg-ink pb-9 pt-14 md:pb-11 md:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[9vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[21vw] leading-none tracking-[-0.045em] text-paper/[0.028]"
      >
        {site.name}
      </div>

      <div className="shell relative z-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <a
              href="#home"
              aria-label={`${site.name} — back to top`}
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#home')
              }}
              className="group inline-flex items-baseline font-serif text-[clamp(2.45rem,5.8vw,4.8rem)] leading-none tracking-[-0.035em] text-paper"
            >
              {site.name}
              <span className="text-ember transition-transform duration-500 ease-expo group-hover:rotate-90">
                .
              </span>
            </a>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-[1.7] text-mist/85">{site.footerTagline}</p>
            <p className="mt-3 font-mono text-[10px] tracking-[0.04em] text-ash">
              {site.location}
              {site.phone ? (
                <>
                  {' · '}
                  <a
                    href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}
                    className="transition-colors duration-300 hover:text-paper"
                  >
                    {site.phone}
                  </a>
                </>
              ) : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} (opens in a new tab)`}
                className="link-line group font-sans text-sm font-medium text-mist transition-colors duration-300 hover:text-paper"
              >
                {social.label}
                <ArrowSwap className="ml-2 h-3 w-3" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollTo('#home')}
              className="group flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2.5 font-sans text-[0.8125rem] font-medium text-mist transition-colors duration-300 hover:border-paper/50 hover:text-paper"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                strokeWidth={1.7}
                className="h-3.5 w-3.5 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2.5 border-t border-paper/10 pt-5 font-sans text-xs text-ash sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Designed &amp; engineered from scratch — React, GSAP &amp; too much attention to detail.</p>
        </div>
      </div>
    </footer>
  )
}
