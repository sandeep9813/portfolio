import { site } from '@/data/portfolio'
import { Mark } from './Mark'

/**
 * Portrait frame with an art-directed fallback: when `site.profileImage`
 * is empty, a generative “eclipse” composition stands in for the photo.
 */
export function PortraitFrame() {
  return (
    <figure className="group relative">
      <div
        data-portrait-frame
        className="theme-panel noise-surface relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-paper/10 bg-graphite sm:rounded-[2.25rem]"
      >
        <div
          data-portrait-art
          className="absolute inset-0"
        >
          {site.profileImage ? (
            <img
              src={site.profileImage}
              alt={`Portrait of ${site.name}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter,transform] duration-[1400ms] ease-expo group-hover:scale-[1.035] group-hover:grayscale-0"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(120% 90% at 76% 12%, #3a2219 0%, #1b1310 38%, #0c0b0a 74%)',
                }}
              />
              <svg
                viewBox="0 0 600 750"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
              >
                <defs>
                  <radialGradient id="pt-sun" cx="48%" cy="42%" r="58%">
                    <stop offset="0%" stopColor="#fff2e8" />
                    <stop offset="30%" stopColor="#ffc2a3" />
                    <stop offset="62%" stopColor="#ff5a2f" />
                    <stop offset="100%" stopColor="#5c1a0a" />
                  </radialGradient>
                  <radialGradient id="pt-shade" cx="34%" cy="28%" r="82%">
                    <stop offset="32%" stopColor="#000" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0.72" />
                  </radialGradient>
                  <linearGradient id="pt-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0.55" stopColor="#0a0908" stopOpacity="0" />
                    <stop offset="1" stopColor="#070706" stopOpacity="0.94" />
                  </linearGradient>
                </defs>

                <g
                  fill="none"
                  stroke="rgba(237,233,225,0.14)"
                  strokeWidth="1"
                  className="transition-transform duration-[1600ms] ease-expo group-hover:rotate-3"
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                >
                  <ellipse cx="420" cy="255" rx="270" ry="74" transform="rotate(-18 420 255)" />
                  <ellipse cx="420" cy="255" rx="336" ry="106" transform="rotate(-18 420 255)" />
                  <ellipse cx="420" cy="255" rx="400" ry="142" transform="rotate(-18 420 255)" strokeOpacity="0.5" />
                  <circle cx="420" cy="255" r="150" strokeOpacity="0.35" />
                </g>

                <g className="transition-transform duration-[1600ms] ease-expo group-hover:-translate-y-2">
                  <circle cx="420" cy="255" r="124" fill="url(#pt-sun)" />
                  <circle cx="420" cy="255" r="124" fill="url(#pt-shade)" />
                  <circle cx="420" cy="255" r="192" fill="none" stroke="rgba(255,90,47,0.24)" />
                </g>

                <circle cx="290" cy="150" r="4" fill="#ede9e1" />
                <circle cx="562" cy="332" r="3" fill="#ff5a2f" />
                <circle cx="482" cy="84" r="2" fill="rgba(237,233,225,0.6)" />

                <rect x="0" y="0" width="600" height="750" fill="url(#pt-fade)" />
              </svg>

              <span className="text-outline-faint absolute -bottom-[0.05em] -left-[0.03em] select-none font-serif text-[clamp(11rem,24vw,21rem)] italic leading-[0.7] tracking-[-0.05em]">
                SS
              </span>

              <div className="absolute left-5 top-5 z-[3] flex items-center gap-2 rounded-full border border-paper/15 bg-ink/30 px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-paper/75 backdrop-blur-md sm:left-6 sm:top-6">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                Portrait / 001
              </div>
              <div className="absolute right-5 top-5 z-[3] font-serif text-[1.15rem] italic leading-none text-paper/80 sm:right-6 sm:top-6">
                {site.firstName} {site.lastName}
              </div>
              <div className="absolute inset-x-5 bottom-5 z-[3] flex items-center justify-between gap-4 sm:inset-x-6 sm:bottom-6">
                <span className="font-sans text-xs font-medium text-paper/75">{site.roleShort}</span>
                <Mark className="h-4 w-4 animate-spin-slow text-ember" strokeWidth={2} />
              </div>
            </div>
          )}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(237,233,225,0.07),inset_0_-90px_130px_-60px_rgba(0,0,0,0.85)]"
        />
      </div>

      <figcaption
        data-portrait-caption
        className="mt-4 flex items-center justify-between gap-4 font-sans text-xs text-ash"
      >
        <span>Fig. 01 — {site.portraitCaption}</span>
        <span className="hidden font-mono text-[10px] tracking-[0.03em] xl:inline">Based in {site.location}</span>
      </figcaption>
    </figure>
  )
}
