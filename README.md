# Sandip Shrestha — Portfolio

A cinematic, dark portfolio for a full-stack developer. Built as a single-page experience where editorial typography, generative SVG artwork, and purposeful motion sit on top of a fast, accessible React foundation.

## Highlights

- **Editorial art direction** — deep navy ink, warm cream type, and soft gold / rust accents; Instrument Serif display statements, DM Sans for readable body and UI copy, and sparing IBM Plex Mono metadata, with natural sentence-case hierarchy, flat solid surfaces, hairline rules, and paper grain instead of glass cards or neon glows.
- **Dark and light themes** — opens in the signature navy dark mode; the navbar sun/moon toggle switches to a warm off-white light theme, remembers the choice in `localStorage`, and restores it before first paint.
- **Choreographed entrance** — a preloader that waits for fonts (with a timeout fallback) so headline reveals never fire against fallback fonts.
- **Smooth scrolling** — Lenis-powered scrolling with sticky project chapters and ScrollTrigger-driven active navigation.
- **Generative project visuals** — three hand-built SVG concept pieces (Aether, Monolith, Vanishing Point) with hover transforms, zoom, and a custom cursor "View case" state.
- **Full sections** — Hero, About, Skills, Projects, Experience, Contact, and Footer, all driven from typed data files.
- **Reduced motion support** — GSAP animations and Lenis opt out under `prefers-reduced-motion`; the preloader short-circuits and content is shown immediately.
- **Accessible navigation** — skip link, focus-managed mobile dialog, keyboard focus returns, semantic landmarks, and visible focus styles.
- **Responsive from 320px up** — verified across mobile, tablet, laptop, and wide desktop viewports.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) with React and Tailwind CSS v4 plugins
- [Tailwind CSS v4](https://tailwindcss.com/)
- [GSAP](https://gsap.com/) + ScrollTrigger via `@gsap/react`
- [Framer Motion](https://motion.dev/) for UI state transitions
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- [Lucide React](https://lucide.dev/) for icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check with `tsc -b` and build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Customizing Content

Almost all copy lives in three typed files. Replace the bracketed placeholders before publishing — the site deliberately ships with neutral, non-fabricated placeholders instead of invented credentials.

- **`src/data/portfolio.ts`** — name, role, availability, location, email, URL, hero intro, socials, about copy, stats, experience timeline, certifications, and contact copy.
  - `site.profileImage` is empty by default; the About portrait falls back to a generative frame. To use a photo, add it to `public/` and set `site.profileImage` (for example `/portrait.jpg`).
  - Experience entries and `certifications` are placeholders; the certifications block only renders when the array has items.
- **`src/data/projects.ts`** — project titles, years, statuses, descriptions, tech tags, links, and visual variant assignments.
  - Replace `https://example.com` live demo links with real case studies or remove them.
- **`src/data/skills.ts`** — skill categories and technologies. The About stats are derived from these arrays.

### Site Metadata

Edit `index.html` for the page title, description, canonical URL, and Open Graph / Twitter tags. Replace every `https://yourdomain.com/` reference with your real domain and add an `og:image` if you have one.

### Design Tokens

Global styles and Tailwind theme tokens live at the top of `src/styles/globals.css`.

- **Instrument Serif** drives hero names, section headlines, display numbers, and italic gold and rust accents.
- **DM Sans** carries navigation, body paragraphs, buttons, chips, labels, and supporting interface copy.
- **IBM Plex Mono** is reserved for small metadata such as indices, years, handles, and project information.

Fonts are loaded in `index.html` and awaited by the app from the `fontSpecs` list in `src/App.tsx`; update both lists together if you swap typefaces. The stacks include Iowan Old Style / Palatino / Georgia, Helvetica Neue / Arial, and system monospace fallbacks when network fonts are unavailable.

The dark palette uses navy `#14213D` with cream `#EFEAE0` text and soft gold `#E0A84E` accents. The light palette is overridden under `:root[data-theme="light"]` in `src/styles/globals.css` and uses white `#FFFFFF` with navy `#1B2A47` text and rust `#B4532A` accents. Hairline rules, architectural grid textures, dot grids, cursor rings, and particle specks read from CSS variables so both themes stay consistent without ambient glow blobs. Surfaces are solid; artwork and footer panels marked `.theme-panel` intentionally keep their navy dark palette in both themes. `src/hooks/useTheme.ts` powers the navbar toggle and persists the selection; the inline script in `index.html` applies the stored theme before first paint.

## Project Structure

```text
src/
├── animations/       # GSAP setup, SplitText reveal, ScrollTrigger helpers
├── components/       # Shared UI, navigation, preloader, project artwork, cursor
├── data/             # Typed portfolio content (edit these first)
├── hooks/            # Reduced-motion-aware GSAP hook, media query hook
├── lib/              # Class utilities, Lenis smooth-scroll provider and context hook
├── sections/         # Page sections composed in App.tsx
├── styles/           # Tailwind v4 theme, custom CSS, reduced-motion rules
├── App.tsx           # Font gating, scroll lock, preloader, section layout
└── main.tsx          # Entry point
```

## Motion & Accessibility Notes

- **Font gating:** `App.tsx` waits for Instrument Serif, DM Sans, and IBM Plex Mono (with a 4s timeout) before mounting the main content and releasing the preloader, preventing split-text reveals from measuring fallback fonts.
- **Reduced motion:** All animation hooks, Lenis, the marquee, and the preloader check `prefers-reduced-motion`. Content is visible without animation in this mode.
- **Scroll locking:** Lenis is locked while the preloader is active and restored when content is ready; `ScrollTrigger.refresh()` runs after fonts and the layout are ready.
- **Mobile menu:** The overlay is a focus-trapped dialog; `Escape` closes it and returns focus to the menu toggle.
- **Sticky layouts:** Sticky columns depend on section ancestors using `overflow-x-clip` rather than `overflow-hidden`.

## Deployment

`npm run build` outputs a static bundle in `dist/` that can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, etc.). Before deploying:

1. Replace all placeholder content and links in `src/data/*`.
2. Update canonical and social URLs in `index.html`.
3. Verify the site over HTTPS, including the font loading and reduced-motion behavior.

Build output includes a large JS chunk warning due to the animation and UI libraries combined in one entry; gzip size remains reasonable, and the warning does not affect the build.
