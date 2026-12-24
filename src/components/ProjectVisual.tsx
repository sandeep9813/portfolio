import { ArrowUpRight } from 'lucide-react'
import type { ProjectVisualVariant } from '@/data/projects'

interface ProjectVisualProps {
  variant: ProjectVisualVariant
  title: string
  image?: string
}

const SERIF = "'Instrument Serif', Georgia, serif"

interface ArtProps {
  monogram: string
}

/* ——— 01 / AETHER ——— */
function AetherArt({ monogram }: ArtProps) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ae-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d3156" />
          <stop offset="0.48" stopColor="#172747" />
          <stop offset="1" stopColor="#14213d" />
        </linearGradient>
        <linearGradient id="ae-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14213d" stopOpacity="0" />
          <stop offset="1" stopColor="#14213d" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      <rect width="1200" height="800" fill="url(#ae-bg)" />

      <text
        x="46"
        y="706"
        fontFamily={SERIF}
        fontStyle="italic"
        fontSize="470"
        fill="none"
        stroke="rgba(239,234,224,0.15)"
        strokeWidth="1.5"
        className="art-el art-wm"
      >
        {monogram}
      </text>

      <g className="art-el art-rings">
        <ellipse cx="790" cy="345" rx="300" ry="84" transform="rotate(-18 790 345)" fill="none" stroke="rgba(239,234,224,0.16)" />
        <ellipse cx="790" cy="345" rx="372" ry="116" transform="rotate(-18 790 345)" fill="none" stroke="rgba(239,234,224,0.1)" />
        <ellipse cx="790" cy="345" rx="450" ry="150" transform="rotate(-18 790 345)" fill="none" stroke="rgba(239,234,224,0.07)" />
        <ellipse cx="790" cy="345" rx="376" ry="118" transform="rotate(-18 790 345)" fill="none" stroke="rgba(224,168,78,0.35)" strokeDasharray="2 14" />
      </g>

      <g className="art-el art-sun">
        <circle cx="790" cy="345" r="196" fill="#e0a84e" />
        <circle cx="836" cy="382" r="166" fill="#14213d" />
        <circle cx="790" cy="345" r="196" fill="none" stroke="rgba(239,234,224,0.38)" strokeWidth="1" />
        <path d="M 660 238 A 176 176 0 0 1 860 196" fill="none" stroke="rgba(239,234,224,0.55)" strokeWidth="2" strokeLinecap="round" />
      </g>

      <rect x="0" y="560" width="1200" height="240" fill="url(#ae-floor)" />

      <g transform="rotate(4 250 250)">
        <g className="art-el art-card-b">
          <rect x="84" y="130" width="224" height="150" rx="18" fill="#1b2e52" stroke="rgba(239,234,224,0.24)" />
          <rect x="102" y="148" width="78" height="114" rx="11" fill="#e0a84e" />
          <rect x="198" y="162" width="84" height="8" rx="4" fill="rgba(239,234,224,0.62)" />
          <rect x="198" y="180" width="56" height="6" rx="3" fill="rgba(239,234,224,0.28)" />
          <rect x="198" y="198" width="68" height="6" rx="3" fill="rgba(239,234,224,0.18)" />
          <rect x="198" y="230" width="58" height="22" rx="11" fill="#e0a84e" />
          <circle cx="268" cy="241" r="3.5" fill="#14213d" />
        </g>
      </g>

      <g transform="rotate(-5 250 520)">
        <g className="art-el art-card-a">
          <rect x="110" y="434" width="258" height="182" rx="20" fill="#1b2e52" stroke="rgba(239,234,224,0.22)" />
          <circle cx="150" cy="478" r="17" fill="#e0a84e" />
          <path d="M 143 478 l 5 5 l 9 -11" fill="none" stroke="#14213d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="180" y="466" width="104" height="8" rx="4" fill="rgba(239,234,224,0.6)" />
          <rect x="180" y="484" width="64" height="6" rx="3" fill="rgba(239,234,224,0.25)" />
          <rect x="128" y="520" width="222" height="74" rx="12" fill="rgba(20,33,61,0.5)" stroke="rgba(239,234,224,0.1)" />
          <rect x="144" y="538" width="86" height="7" rx="3.5" fill="rgba(239,234,224,0.45)" />
          <rect x="144" y="556" width="128" height="6" rx="3" fill="rgba(239,234,224,0.2)" />
          <rect x="144" y="572" width="60" height="6" rx="3" fill="rgba(239,234,224,0.2)" />
          <circle cx="322" cy="557" r="14" fill="rgba(239,234,224,0.12)" stroke="rgba(239,234,224,0.3)" />
          <path d="M 322 550 l 0 14 M 315 557 l 14 0" stroke="#efeae0" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      <g transform="rotate(6 1090 160)">
        <g className="art-el art-card-c">
          <rect x="1010" y="116" width="150" height="92" rx="14" fill="#1b2e52" stroke="rgba(239,234,224,0.2)" />
          <circle cx="1036" cy="142" r="8" fill="rgba(239,234,224,0.25)" />
          <rect x="1054" y="136" width="64" height="6" rx="3" fill="rgba(239,234,224,0.55)" />
          <rect x="1054" y="148" width="40" height="5" rx="2.5" fill="rgba(239,234,224,0.22)" />
          <rect x="1028" y="170" width="114" height="6" rx="3" fill="rgba(239,234,224,0.16)" />
          <rect x="1028" y="184" width="74" height="6" rx="3" fill="rgba(224,168,78,0.55)" />
        </g>
      </g>

      <g stroke="rgba(239,234,224,0.35)" strokeWidth="1.4" strokeLinecap="round">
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
        <pattern id="mo-dots" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="rgba(239,234,224,0.16)" />
        </pattern>
        <linearGradient id="mo-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14213d" stopOpacity="0" />
          <stop offset="1" stopColor="#14213d" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      <rect width="1200" height="800" fill="#14213d" />
      <rect width="1200" height="800" fill="url(#mo-dots)" opacity="0.7" />

      <text
        x="760"
        y="716"
        fontFamily={SERIF}
        fontStyle="italic"
        fontSize="470"
        fill="none"
        stroke="rgba(239,234,224,0.13)"
        strokeWidth="1.5"
        className="art-el art-wm"
      >
        {monogram}
      </text>

      <g className="art-el art-slab-1">
        <rect x="246" y="318" width="196" height="444" rx="30" fill="#1b2e52" stroke="rgba(239,234,224,0.14)" />
        <rect x="262" y="342" width="1.5" height="394" fill="rgba(239,234,224,0.3)" />
        <rect x="286" y="368" width="90" height="7" rx="3.5" fill="rgba(239,234,224,0.28)" />
        <rect x="286" y="386" width="54" height="6" rx="3" fill="rgba(239,234,224,0.14)" />
        <g fill="rgba(239,234,224,0.1)">
          <rect x="286" y="470" width="116" height="9" rx="4.5" />
          <rect x="286" y="492" width="86" height="9" rx="4.5" />
          <rect x="286" y="514" width="104" height="9" rx="4.5" opacity="0.6" />
        </g>
      </g>

      <g className="art-el art-slab-3">
        <rect x="770" y="252" width="214" height="510" rx="32" fill="#243c66" stroke="rgba(239,234,224,0.14)" />
        <rect x="788" y="278" width="1.5" height="456" fill="rgba(239,234,224,0.26)" />
        <g fill="rgba(239,234,224,0.1)">
          <rect x="814" y="606" width="130" height="8" rx="4" />
          <rect x="814" y="626" width="96" height="8" rx="4" />
          <rect x="814" y="646" width="112" height="8" rx="4" opacity="0.6" />
        </g>
        <g>
          <circle cx="830" cy="322" r="18" fill="rgba(239,234,224,0.14)" stroke="rgba(239,234,224,0.28)" />
          <circle cx="862" cy="322" r="18" fill="rgba(224,168,78,0.72)" stroke="rgba(20,33,61,0.5)" />
          <circle cx="894" cy="322" r="18" fill="rgba(239,234,224,0.22)" stroke="rgba(239,234,224,0.3)" />
        </g>
      </g>

      <g className="art-el art-slab-2">
        <rect x="472" y="140" width="258" height="622" rx="38" fill="#1f355c" stroke="rgba(239,234,224,0.2)" />
        <rect x="490" y="166" width="1.5" height="566" fill="rgba(239,234,224,0.36)" />
        <rect x="512" y="190" width="182" height="266" rx="16" fill="#0f1b34" stroke="rgba(239,234,224,0.12)" />
        <rect x="530" y="210" width="74" height="7" rx="3.5" fill="rgba(239,234,224,0.5)" />
        <rect x="530" y="226" width="48" height="5" rx="2.5" fill="rgba(239,234,224,0.2)" />
        <g fill="rgba(239,234,224,0.12)">
          <rect x="530" y="262" width="146" height="10" rx="5" />
          <rect x="530" y="286" width="112" height="10" rx="5" opacity="0.75" />
          <rect x="530" y="310" width="132" height="10" rx="5" opacity="0.55" />
        </g>
        <rect x="530" y="346" width="66" height="22" rx="11" fill="rgba(224,168,78,0.85)" />
        <g>
          <rect x="512" y="480" width="182" height="104" rx="16" fill="#0f1b34" stroke="rgba(239,234,224,0.1)" />
          <circle cx="546" cy="514" r="13" fill="rgba(239,234,224,0.18)" stroke="rgba(239,234,224,0.3)" />
          <rect x="570" y="506" width="92" height="6" rx="3" fill="rgba(239,234,224,0.42)" />
          <rect x="570" y="520" width="62" height="5" rx="2.5" fill="rgba(239,234,224,0.18)" />
          <circle cx="552" cy="556" r="7" fill="#e0a84e" />
          <path d="M 552 562 l 0 12 l 4 4 l 4 -4 l 0 -12 Z" fill="#e0a84e" />
          <rect x="570" y="550" width="76" height="6" rx="3" fill="rgba(239,234,224,0.26)" />
        </g>
        <circle cx="594" cy="674" r="7" fill="rgba(239,234,224,0.25)" />
        <circle cx="618" cy="674" r="7" fill="rgba(239,234,224,0.16)" />
        <circle cx="642" cy="674" r="7" fill="rgba(239,234,224,0.1)" />
      </g>

      <rect x="0" y="672" width="1200" height="128" fill="url(#mo-floor)" />
      <path d="M 280 688 H 920" stroke="rgba(224,168,78,0.55)" strokeWidth="1.2" strokeLinecap="round" />

      <g stroke="rgba(239,234,224,0.32)" strokeWidth="1.4" strokeLinecap="round">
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
        <linearGradient id="vp-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14213d" stopOpacity="0" />
          <stop offset="1" stopColor="#14213d" stopOpacity="0.94" />
        </linearGradient>
      </defs>

      <rect width="1200" height="800" fill="#14213d" />

      <text
        x="752"
        y="704"
        fontFamily={SERIF}
        fontStyle="italic"
        fontSize="500"
        fill="none"
        stroke="rgba(239,234,224,0.14)"
        strokeWidth="1.5"
        className="art-el art-wm"
      >
        {monogram}
      </text>

      <g className="art-el art-tunnel" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <g stroke="rgba(239,234,224,0.2)" strokeWidth="1">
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
            stroke={frame.ember ? 'rgba(224,168,78,0.65)' : 'rgba(239,234,224,1)'}
            strokeOpacity={frame.ember ? Math.min(0.65, frame.opacity + 0.25) : frame.opacity}
            strokeWidth={frame.ember ? 1.6 : 1.1}
          />
        ))}
      </g>

      <g className="art-el art-ring">
        <circle cx="600" cy="380" r="92" fill="none" stroke="rgba(239,234,224,0.3)" strokeDasharray="2 12" strokeLinecap="round" />
        <circle cx="600" cy="380" r="48" fill="none" stroke="#e0a84e" strokeWidth="2" />
        <circle cx="600" cy="380" r="7" fill="#e0a84e" />
        <path d="M 600 318 v 16 M 600 426 v 16 M 538 380 h 16 M 646 380 h 16" stroke="rgba(239,234,224,0.7)" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      <g fill="none" stroke="rgba(224,168,78,0.6)" strokeWidth="1.4">
        <path d="M 118 132 l 12 12 l -12 12 l -12 -12 Z" />
        <circle cx="1082" cy="640" r="7" />
      </g>

      <rect x="0" y="640" width="1200" height="160" fill="url(#vp-floor)" />
    </svg>
  )
}

export function ProjectVisual({ variant, title, image }: ProjectVisualProps) {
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

      <div className="absolute inset-x-4 bottom-4 z-[4] flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-6">
        <div>
          <p className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[0.95] tracking-[-0.025em] text-paper">
            {title}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="pv-cta hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-paper/30 bg-ink text-paper sm:flex"
        >
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  )
}
