import { ArrowUpRight } from 'lucide-react'
import type { ProjectVisualVariant } from '@/data/projects'

interface ProjectVisualProps {
  variant: ProjectVisualVariant
  index: string
  year: string
  status: string
  title: string
  image?: string
}

const SERIF = "'Instrument Serif', Georgia, serif"
const MONO = "'IBM Plex Mono', ui-monospace, monospace"

interface ArtProps {
  monogram: string
}

/* ——— 01 / AETHER ——— */
function AetherArt({ monogram }: ArtProps) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ae-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#10274a" />
          <stop offset="0.48" stopColor="#0a1930" />
          <stop offset="1" stopColor="#050b16" />
        </linearGradient>
        <radialGradient id="ae-sun" cx="42%" cy="36%" r="64%">
          <stop offset="0%" stopColor="#f2f9ff" />
          <stop offset="22%" stopColor="#bfdcff" />
          <stop offset="48%" stopColor="#6fb0ff" />
          <stop offset="62%" stopColor="#4d9bff" />
          <stop offset="84%" stopColor="#123a7a" />
          <stop offset="100%" stopColor="#0a2148" />
        </radialGradient>
        <radialGradient id="ae-shade" cx="30%" cy="24%" r="86%">
          <stop offset="34%" stopColor="#050a14" stopOpacity="0" />
          <stop offset="100%" stopColor="#050a14" stopOpacity="0.8" />
        </radialGradient>
        <linearGradient id="ae-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(232,241,255,0.12)" />
          <stop offset="1" stopColor="rgba(232,241,255,0.03)" />
        </linearGradient>
        <linearGradient id="ae-thumb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8cc0ff" />
          <stop offset="1" stopColor="#0d2a55" />
        </linearGradient>
        <linearGradient id="ae-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050b16" stopOpacity="0" />
          <stop offset="1" stopColor="#050b16" stopOpacity="0.92" />
        </linearGradient>
        <filter id="ae-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
      </defs>

      <rect width="1200" height="800" fill="url(#ae-bg)" />

      <text
        x="46"
        y="706"
        fontFamily={SERIF}
        fontStyle="italic"
        fontSize="470"
        fill="none"
        stroke="rgba(232,241,255,0.15)"
        strokeWidth="1.5"
        className="art-el art-wm"
      >
        {monogram}
      </text>

      <g className="art-el art-rings">
        <ellipse cx="790" cy="345" rx="300" ry="84" transform="rotate(-18 790 345)" fill="none" stroke="rgba(232,241,255,0.16)" />
        <ellipse cx="790" cy="345" rx="372" ry="116" transform="rotate(-18 790 345)" fill="none" stroke="rgba(232,241,255,0.1)" />
        <ellipse cx="790" cy="345" rx="450" ry="150" transform="rotate(-18 790 345)" fill="none" stroke="rgba(232,241,255,0.07)" />
        <ellipse cx="790" cy="345" rx="376" ry="118" transform="rotate(-18 790 345)" fill="none" stroke="rgba(77,155,255,0.35)" strokeDasharray="2 14" />
      </g>

      <g className="art-el art-glow" filter="url(#ae-blur)">
        <circle cx="790" cy="345" r="235" fill="rgba(77,155,255,0.4)" />
      </g>

      <g className="art-el art-sun">
        <circle cx="790" cy="345" r="196" fill="url(#ae-sun)" />
        <circle cx="790" cy="345" r="196" fill="url(#ae-shade)" />
        <circle cx="790" cy="345" r="196" fill="none" stroke="rgba(180,215,255,0.38)" strokeWidth="1" />
        <path d="M 660 238 A 176 176 0 0 1 860 196" fill="none" stroke="rgba(240,248,255,0.55)" strokeWidth="2" strokeLinecap="round" />
      </g>

      <rect x="0" y="560" width="1200" height="240" fill="url(#ae-floor)" />

      <g transform="rotate(4 250 250)">
        <g className="art-el art-card-b">
          <rect x="84" y="130" width="224" height="150" rx="18" fill="url(#ae-card)" stroke="rgba(232,241,255,0.24)" />
          <rect x="102" y="148" width="78" height="114" rx="11" fill="url(#ae-thumb)" />
          <rect x="198" y="162" width="84" height="8" rx="4" fill="rgba(232,241,255,0.62)" />
          <rect x="198" y="180" width="56" height="6" rx="3" fill="rgba(232,241,255,0.28)" />
          <rect x="198" y="198" width="68" height="6" rx="3" fill="rgba(232,241,255,0.18)" />
          <rect x="198" y="230" width="58" height="22" rx="11" fill="#4d9bff" />
          <circle cx="268" cy="241" r="3.5" fill="#050b16" />
        </g>
      </g>

      <g transform="rotate(-5 250 520)">
        <g className="art-el art-card-a">
          <rect x="110" y="434" width="258" height="182" rx="20" fill="url(#ae-card)" stroke="rgba(232,241,255,0.22)" />
          <circle cx="150" cy="478" r="17" fill="#4d9bff" />
          <path d="M 143 478 l 5 5 l 9 -11" fill="none" stroke="#050b16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="180" y="466" width="104" height="8" rx="4" fill="rgba(232,241,255,0.6)" />
          <rect x="180" y="484" width="64" height="6" rx="3" fill="rgba(232,241,255,0.25)" />
          <rect x="128" y="520" width="222" height="74" rx="12" fill="rgba(5,11,22,0.5)" stroke="rgba(232,241,255,0.1)" />
          <rect x="144" y="538" width="86" height="7" rx="3.5" fill="rgba(232,241,255,0.45)" />
          <rect x="144" y="556" width="128" height="6" rx="3" fill="rgba(232,241,255,0.2)" />
          <rect x="144" y="572" width="60" height="6" rx="3" fill="rgba(232,241,255,0.2)" />
          <circle cx="322" cy="557" r="14" fill="rgba(232,241,255,0.12)" stroke="rgba(232,241,255,0.3)" />
          <path d="M 322 550 l 0 14 M 315 557 l 14 0" stroke="#e8f1ff" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      <g transform="rotate(6 1090 160)">
        <g className="art-el art-card-c">
          <rect x="1010" y="116" width="150" height="92" rx="14" fill="url(#ae-card)" stroke="rgba(232,241,255,0.2)" />
          <circle cx="1036" cy="142" r="8" fill="rgba(232,241,255,0.25)" />
          <rect x="1054" y="136" width="64" height="6" rx="3" fill="rgba(232,241,255,0.55)" />
          <rect x="1054" y="148" width="40" height="5" rx="2.5" fill="rgba(232,241,255,0.22)" />
          <rect x="1028" y="170" width="114" height="6" rx="3" fill="rgba(232,241,255,0.16)" />
          <rect x="1028" y="184" width="74" height="6" rx="3" fill="rgba(77,155,255,0.55)" />
        </g>
      </g>

      <g stroke="rgba(232,241,255,0.35)" strokeWidth="1.4" strokeLinecap="round">
        <path d="M 976 650 h 14 M 983 643 v 14" />
        <path d="M 1116 640 h 10 M 1121 635 v 10" />
        <path d="M 64 88 h 10 M 69 83 v 10" />
      </g>

    </svg>
  )
}

/* ——— 02 / MONOLITH ——— */
function MonolithArt({ monogram }: ArtProps) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="mo-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1626" />
          <stop offset="0.55" stopColor="#070f1c" />
          <stop offset="1" stopColor="#060d1a" />
        </linearGradient>
        <radialGradient id="mo-light" cx="50%" cy="0%" r="72%">
          <stop offset="0" stopColor="rgba(232,241,255,0.17)" />
          <stop offset="0.55" stopColor="rgba(232,241,255,0.04)" />
          <stop offset="1" stopColor="rgba(232,241,255,0)" />
        </radialGradient>
        <linearGradient id="mo-slab-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2c4363" />
          <stop offset="0.45" stopColor="#172a44" />
          <stop offset="1" stopColor="#0a1524" />
        </linearGradient>
        <linearGradient id="mo-slab-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e3350" />
          <stop offset="1" stopColor="#08121f" />
        </linearGradient>
        <linearGradient id="mo-slab-c" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#26405f" />
          <stop offset="1" stopColor="#0c1a2c" />
        </linearGradient>
        <pattern id="mo-dots" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="rgba(232,241,255,0.16)" />
        </pattern>
        <filter id="mo-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="50" />
        </filter>
        <linearGradient id="mo-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060d1a" stopOpacity="0" />
          <stop offset="1" stopColor="#060d1a" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <rect width="1200" height="800" fill="url(#mo-bg)" />
      <rect width="1200" height="800" fill="url(#mo-light)" />
      <rect width="1200" height="800" fill="url(#mo-dots)" opacity="0.7" />

      <text
        x="760"
        y="716"
        fontFamily={SERIF}
        fontStyle="italic"
        fontSize="470"
        fill="none"
        stroke="rgba(232,241,255,0.13)"
        strokeWidth="1.5"
        className="art-el art-wm"
      >
        {monogram}
      </text>

      <g className="art-el art-glow" filter="url(#mo-blur)">
        <ellipse cx="610" cy="280" rx="320" ry="230" fill="rgba(77,155,255,0.2)" />
      </g>

      <ellipse cx="610" cy="690" rx="470" ry="62" fill="rgba(0,0,0,0.55)" filter="url(#mo-blur)" />

      <g className="art-el art-slab-1">
        <rect x="246" y="318" width="196" height="444" rx="30" fill="url(#mo-slab-b)" stroke="rgba(232,241,255,0.14)" />
        <rect x="262" y="342" width="1.5" height="394" fill="rgba(232,241,255,0.3)" />
        <rect x="286" y="368" width="90" height="7" rx="3.5" fill="rgba(232,241,255,0.28)" />
        <rect x="286" y="386" width="54" height="6" rx="3" fill="rgba(232,241,255,0.14)" />
        <g fill="rgba(232,241,255,0.1)">
          <rect x="286" y="470" width="116" height="9" rx="4.5" />
          <rect x="286" y="492" width="86" height="9" rx="4.5" />
          <rect x="286" y="514" width="104" height="9" rx="4.5" opacity="0.6" />
        </g>
      </g>

      <g className="art-el art-slab-3">
        <rect x="770" y="252" width="214" height="510" rx="32" fill="url(#mo-slab-c)" stroke="rgba(232,241,255,0.14)" />
        <rect x="788" y="278" width="1.5" height="456" fill="rgba(232,241,255,0.26)" />
        <g fill="rgba(232,241,255,0.1)">
          <rect x="814" y="606" width="130" height="8" rx="4" />
          <rect x="814" y="626" width="96" height="8" rx="4" />
          <rect x="814" y="646" width="112" height="8" rx="4" opacity="0.6" />
        </g>
        <g>
          <circle cx="830" cy="322" r="18" fill="rgba(232,241,255,0.14)" stroke="rgba(232,241,255,0.28)" />
          <circle cx="862" cy="322" r="18" fill="rgba(77,155,255,0.72)" stroke="rgba(5,11,22,0.5)" />
          <circle cx="894" cy="322" r="18" fill="rgba(232,241,255,0.22)" stroke="rgba(232,241,255,0.3)" />
        </g>
      </g>

      <g className="art-el art-slab-2">
        <rect x="472" y="140" width="258" height="622" rx="38" fill="url(#mo-slab-a)" stroke="rgba(232,241,255,0.2)" />
        <rect x="490" y="166" width="1.5" height="566" fill="rgba(232,241,255,0.36)" />
        <rect x="512" y="190" width="182" height="266" rx="16" fill="rgba(5,11,22,0.5)" stroke="rgba(232,241,255,0.12)" />
        <rect x="530" y="210" width="74" height="7" rx="3.5" fill="rgba(232,241,255,0.5)" />
        <rect x="530" y="226" width="48" height="5" rx="2.5" fill="rgba(232,241,255,0.2)" />
        <g fill="rgba(232,241,255,0.12)">
          <rect x="530" y="262" width="146" height="10" rx="5" />
          <rect x="530" y="286" width="112" height="10" rx="5" opacity="0.75" />
          <rect x="530" y="310" width="132" height="10" rx="5" opacity="0.55" />
        </g>
        <rect x="530" y="346" width="66" height="22" rx="11" fill="rgba(77,155,255,0.85)" />
        <g>
          <rect x="512" y="480" width="182" height="104" rx="16" fill="rgba(5,11,22,0.46)" stroke="rgba(232,241,255,0.1)" />
          <circle cx="546" cy="514" r="13" fill="rgba(232,241,255,0.18)" stroke="rgba(232,241,255,0.3)" />
          <rect x="570" y="506" width="92" height="6" rx="3" fill="rgba(232,241,255,0.42)" />
          <rect x="570" y="520" width="62" height="5" rx="2.5" fill="rgba(232,241,255,0.18)" />
          <circle cx="552" cy="556" r="7" fill="#4d9bff" />
          <path d="M 552 562 l 0 12 l 4 4 l 4 -4 l 0 -12 Z" fill="#4d9bff" />
          <rect x="570" y="550" width="76" height="6" rx="3" fill="rgba(232,241,255,0.26)" />
        </g>
        <circle cx="594" cy="674" r="7" fill="rgba(232,241,255,0.25)" />
        <circle cx="618" cy="674" r="7" fill="rgba(232,241,255,0.16)" />
        <circle cx="642" cy="674" r="7" fill="rgba(232,241,255,0.1)" />
      </g>

      <g className="art-el art-cursors">
        <path d="M 700 470 C 760 440 820 430 902 458" fill="none" stroke="rgba(232,241,255,0.32)" strokeWidth="1.4" strokeDasharray="3 7" strokeLinecap="round" />
        <g>
          <circle cx="700" cy="470" r="5.5" fill="#4d9bff" />
          <circle cx="700" cy="470" r="15" fill="none" stroke="rgba(77,155,255,0.5)" />
          <rect x="714" y="450" width="70" height="24" rx="8" fill="#4d9bff" />
          <text x="724" y="466" fontFamily={MONO} fontSize="10" letterSpacing="0.4" fill="#050b16">You</text>
        </g>
        <g>
          <circle cx="905" cy="458" r="5.5" fill="#e8f1ff" />
          <circle cx="905" cy="458" r="15" fill="none" stroke="rgba(232,241,255,0.35)" />
          <rect x="919" y="438" width="86" height="24" rx="8" fill="rgba(232,241,255,0.92)" />
          <text x="929" y="454" fontFamily={MONO} fontSize="10" letterSpacing="0.4" fill="#050b16">Maya</text>
        </g>
      </g>

      <rect x="0" y="672" width="1200" height="128" fill="url(#mo-floor)" />
      <path d="M 280 688 H 920" stroke="rgba(77,155,255,0.55)" strokeWidth="1.2" strokeLinecap="round" />

      <g stroke="rgba(232,241,255,0.32)" strokeWidth="1.4" strokeLinecap="round">
        <path d="M 104 134 h 12 M 110 128 v 12" />
        <path d="M 1084 628 h 12 M 1090 622 v 12" />
      </g>
    </svg>
  )
}

/* ——— 03 / VANISHING POINT ——— */
const VANISHING_RAYS = Array.from({ length: 24 }, (_, index) => {
  const angle = (index / 24) * Math.PI * 2
  return {
    x1: 600 + Math.cos(angle) * 64,
    y1: 380 + Math.sin(angle) * 64,
    x2: 600 + Math.cos(angle) * 1200,
    y2: 380 + Math.sin(angle) * 1200,
    strong: index % 6 === 0,
  }
})

const VANISHING_FRAMES = Array.from({ length: 15 }, (_, index) => {
  const t = index / 14
  const eased = Math.pow(t, 2.15)
  const width = 120 + eased * 1480
  const height = 84 + eased * 980
  return {
    x: 600 - width / 2,
    y: 380 - height / 2,
    width,
    height,
    rx: 8 + eased * 28,
    opacity: 0.34 - t * 0.24,
    ember: index === 2 || index === 7,
  }
})

function VanishingArt({ monogram }: ArtProps) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="vp-bg" cx="50%" cy="47%" r="72%">
          <stop offset="0" stopColor="#0e2a55" />
          <stop offset="0.32" stopColor="#0a1c36" />
          <stop offset="0.68" stopColor="#060f1d" />
          <stop offset="1" stopColor="#050b16" />
        </radialGradient>
        <linearGradient id="vp-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050b16" stopOpacity="0" />
          <stop offset="1" stopColor="#050b16" stopOpacity="0.94" />
        </linearGradient>
        <filter id="vp-blur" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="40" />
        </filter>
      </defs>

      <rect width="1200" height="800" fill="url(#vp-bg)" />

      <text
        x="752"
        y="704"
        fontFamily={SERIF}
        fontStyle="italic"
        fontSize="500"
        fill="none"
        stroke="rgba(232,241,255,0.14)"
        strokeWidth="1.5"
        className="art-el art-wm"
      >
        {monogram}
      </text>

      <g className="art-el art-glow" filter="url(#vp-blur)">
        <circle cx="600" cy="380" r="190" fill="rgba(77,155,255,0.34)" />
      </g>

      <g className="art-el art-tunnel" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <g stroke="rgba(232,241,255,0.2)" strokeWidth="1">
          {VANISHING_RAYS.map((ray, index) => (
            <line
              key={index}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              strokeOpacity={ray.strong ? 0.4 : 0.12}
            />
          ))}
        </g>

        {VANISHING_FRAMES.map((frame, index) => (
          <rect
            key={index}
            x={frame.x}
            y={frame.y}
            width={frame.width}
            height={frame.height}
            rx={frame.rx}
            fill="none"
            stroke={frame.ember ? 'rgba(77,155,255,0.65)' : 'rgba(232,241,255,1)'}
            strokeOpacity={frame.ember ? Math.min(0.65, frame.opacity + 0.25) : frame.opacity}
            strokeWidth={frame.ember ? 1.6 : 1.1}
          />
        ))}
      </g>

      <g className="art-el art-ring">
        <circle cx="600" cy="380" r="92" fill="none" stroke="rgba(232,241,255,0.3)" strokeDasharray="2 12" strokeLinecap="round" />
        <circle cx="600" cy="380" r="48" fill="none" stroke="#4d9bff" strokeWidth="2" />
        <circle cx="600" cy="380" r="7" fill="#4d9bff" />
        <path d="M 600 318 v 16 M 600 426 v 16 M 538 380 h 16 M 646 380 h 16" stroke="rgba(232,241,255,0.7)" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      <g fill="none" stroke="rgba(77,155,255,0.6)" strokeWidth="1.4">
        <path d="M 118 132 l 12 12 l -12 12 l -12 -12 Z" />
        <circle cx="1082" cy="640" r="7" />
      </g>

      <rect x="0" y="640" width="1200" height="160" fill="url(#vp-floor)" />
    </svg>
  )
}

export function ProjectVisual({ variant, index, year, status, title, image }: ProjectVisualProps) {
  const monogram = title.trim().charAt(0).toLowerCase()

  return (
    <div data-visual-root className="noise-surface absolute inset-0 h-full w-full overflow-hidden bg-graphite">
      <div data-visual-art className="pv-zoom absolute inset-0">
        {image ? (
          <img
            src={image}
            alt={`${title} interface screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : variant === 'aether' ? (
          <AetherArt monogram={monogram} />
        ) : variant === 'monolith' ? (
          <MonolithArt monogram={monogram} />
        ) : (
          <VanishingArt monogram={monogram} />
        )}
      </div>

      <div
        aria-hidden="true"
        className={
          image
            ? 'pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/80 via-black/15 to-black/45'
            : 'pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/60 via-transparent to-black/25'
        }
      />

      <div className="absolute left-4 top-4 z-[4] flex items-center gap-2 sm:left-6 sm:top-6">
        <span className="glass rounded-full px-3 py-1.5 font-sans text-[0.6875rem] font-medium text-paper/85">
          {status}
        </span>
      </div>
      <div className="absolute right-4 top-4 z-[4] font-mono text-[10px] tracking-[0.04em] text-paper/65 sm:right-6 sm:top-6">
        {index} / {year}
      </div>

      <div className="absolute inset-x-4 bottom-4 z-[4] flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-6">
        <div>
          <p className="font-serif text-[1.05rem] italic leading-none text-paper/70">Project</p>
          <p className="mt-2 font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[0.95] tracking-[-0.025em] text-paper">
            {title}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="pv-cta hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-paper/25 bg-ink/30 text-paper backdrop-blur-md sm:flex"
        >
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  )
}
