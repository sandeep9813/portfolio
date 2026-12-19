import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from '@/animations/gsapConfig'
import { CustomCursor } from '@/components/CustomCursor'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { Preloader } from '@/components/Preloader'
import { ScrollProgress } from '@/components/ScrollProgress'
import { SmoothScrollProvider } from '@/lib/smoothScroll'
import { useSmoothScroll } from '@/lib/smoothScrollContext'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Philosophy } from '@/sections/Philosophy'
import { Projects } from '@/sections/Projects'
import { Skills } from '@/sections/Skills'

const fontSpecs = [
  '400 1em "Instrument Serif"',
  'italic 400 1em "Instrument Serif"',
  '400 1em "DM Sans"',
  '500 1em "DM Sans"',
  '600 1em "DM Sans"',
  '400 1em "IBM Plex Mono"',
  '500 1em "IBM Plex Mono"',
]

function Portfolio() {
  const { lock, unlock } = useSmoothScroll()
  const [fontsLoaded, setFontsLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  // Load every face up front so SplitText measures the real type and the
  // composed layout is mounted (hidden behind the preloader) before reveal.
  useEffect(() => {
    let active = true
    const timeout = window.setTimeout(() => {
      if (active) setFontsLoaded(true)
    }, 4000)

    const fonts = document.fonts
    const load = fonts
      ? Promise.all([fonts.ready, ...fontSpecs.map((spec) => fonts.load(spec).catch(() => []))])
      : Promise.resolve()

    load.then(() => {
      if (!active) return
      window.clearTimeout(timeout)
      setFontsLoaded(true)
    })

    return () => {
      active = false
      window.clearTimeout(timeout)
    }
  }, [])

  // Lock scroll while the preloader is on screen, then refresh ScrollTrigger.
  useEffect(() => {
    if (!ready) {
      lock()
      return () => unlock()
    }
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(raf)
  }, [ready, lock, unlock])

  useEffect(() => {
    if (!fontsLoaded) return
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(raf)
  }, [fontsLoaded])

  const handleReveal = useCallback(() => setReady(true), [])

  return (
    <>
      <Preloader onReveal={handleReveal} />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:font-sans focus:text-xs focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <div aria-hidden="true" className="grain" />
      <ScrollProgress />
      <CustomCursor />
      <Navbar ready={ready} contentReady={fontsLoaded} />

      {fontsLoaded ? (
        <>
          <main id="main" tabIndex={-1} className="relative outline-none">
            <Hero ready={ready} />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Philosophy />
            <Contact />
          </main>
          <Footer />
        </>
      ) : null}
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Portfolio />
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
