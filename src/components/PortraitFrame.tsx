import { site } from '@/data/portfolio'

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
            <div aria-hidden="true" className="absolute inset-0 bg-ink">
              <svg
                viewBox="0 0 600 750"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
              >
                <defs>
                  <pattern id="pt-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 H 0 V 40" fill="none" stroke="rgba(239,234,224,0.08)" strokeWidth="1" />
                  </pattern>
                  <linearGradient id="pt-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0.55" stopColor="#14213d" stopOpacity="0" />
                    <stop offset="1" stopColor="#14213d" stopOpacity="0.94" />
                  </linearGradient>
                </defs>

                <rect width="600" height="750" fill="#14213d" />
                <rect width="600" height="750" fill="url(#pt-grid)" />

                <g
                  fill="none"
                  stroke="rgba(239,234,224,0.14)"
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
                  <circle cx="420" cy="255" r="140" fill="#e0a84e" />
                  <circle cx="452" cy="282" r="118" fill="#14213d" />
                  <circle cx="420" cy="255" r="140" fill="none" stroke="rgba(239,234,224,0.38)" />
                </g>

                <circle cx="290" cy="150" r="4" fill="#efeae0" />
                <circle cx="562" cy="332" r="3" fill="#e0a84e" />
                <circle cx="482" cy="84" r="2" fill="rgba(239,234,224,0.6)" />

                <rect x="0" y="0" width="600" height="750" fill="url(#pt-fade)" />
              </svg>
            </div>
          )}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(239,234,224,0.08)]"
        />
      </div>
    </figure>
  )
}
