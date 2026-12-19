import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { gsap } from '@/animations/gsapConfig'
import { navItems, site, socials } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import { useSmoothScroll } from '@/lib/smoothScrollContext'
import { ArrowSwap } from './ArrowSwap'
import { SocialIcon } from './BrandIcons'
import { MagneticButton } from './MagneticButton'

const menuVariants: Variants = {
  hidden: {
    clipPath: 'inset(0 0 100% 0)',
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: 0.72,
      ease: [0.76, 0, 0.24, 1],
      when: 'beforeChildren',
      staggerChildren: 0.055,
      delayChildren: 0.14,
    },
  },
  exit: {
    clipPath: 'inset(0 0 100% 0)',
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], when: 'afterChildren', staggerChildren: 0.03 },
  },
}

const menuItemVariants: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
  exit: { y: -22, opacity: 0, transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } },
}

interface NavbarProps {
  ready: boolean
  contentReady: boolean
}

export function Navbar({ ready, contentReady }: NavbarProps) {
  const { scrollTo, lock, unlock } = useSmoothScroll()
  const { theme, toggleTheme } = useTheme()
  const reduced = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)

  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const pendingTarget = useRef<string | null>(null)
  const shouldRestoreFocus = useRef(false)

  useGSAP(
    () => {
      if (!ready || reduced || !navRef.current) return
      const tween = gsap.fromTo(
        navRef.current,
        { yPercent: -130, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.05, delay: 0.35, ease: 'expo.out' },
      )
      return () => {
        tween.kill()
      }
    },
    { scope: navRef, dependencies: [ready, reduced] },
  )

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 40)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!contentReady) return
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => Boolean(section))
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActive(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [contentReady])

  // Lock page while the mobile menu is open; scroll to queued target after closing.
  useEffect(() => {
    if (open) {
      lock()
      return () => unlock()
    }
    const target = pendingTarget.current
    if (target) {
      pendingTarget.current = null
      const raf = requestAnimationFrame(() => scrollTo(target))
      return () => cancelAnimationFrame(raf)
    }
  }, [open, lock, unlock, scrollTo])

  const closeMenu = useCallback((restoreFocus = true) => {
    shouldRestoreFocus.current = restoreFocus
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    const toggle = toggleRef.current
    const focusTimer = window.setTimeout(() => menu?.focus({ preventScroll: true }), 100)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        shouldRestoreFocus.current = true
        setOpen(false)
        return
      }
      if (event.key !== 'Tab' || !menu) return
      const nodes = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((node) => node.getClientRects().length > 0)
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const current = document.activeElement
      if (event.shiftKey) {
        if (current === first || current === menu) {
          event.preventDefault()
          last.focus()
        }
      } else if (current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      if (shouldRestoreFocus.current) {
        shouldRestoreFocus.current = false
        toggle?.focus({ preventScroll: true })
      }
    }
  }, [open])

  const navigate = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    if (open) {
      shouldRestoreFocus.current = false
      pendingTarget.current = href
      setOpen(false)
      return
    }
    scrollTo(href)
  }

  const navigateFromMenu = (href: string) => {
    shouldRestoreFocus.current = false
    pendingTarget.current = href
    setOpen(false)
  }

  const toggleMenu = () => {
    if (open) {
      closeMenu(true)
    } else {
      shouldRestoreFocus.current = false
      setOpen(true)
    }
  }

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          'fixed inset-x-0 top-0 z-[65] border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-expo',
          open
            ? 'border-paper/10 bg-ink'
            : scrolled
              ? 'border-paper/10 bg-ink/80 backdrop-blur-xl'
              : 'border-transparent bg-transparent',
        )}
      >
        <div
          className={cn(
            'shell flex items-center justify-between gap-6 transition-[height] duration-500 ease-expo',
            scrolled ? 'h-[64px] md:h-[72px]' : 'h-[72px] md:h-[88px]',
          )}
        >
          <a
            href="#home"
            aria-label={`${site.name} — back to top`}
            onClick={(event) => navigate(event, '#home')}
            className="group inline-flex items-baseline font-serif text-[2rem] leading-none tracking-[-0.04em] text-paper"
          >
            {site.initials}
            <span className="inline-block text-ember transition-transform duration-500 ease-expo group-hover:rotate-90">.</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-link"
                    aria-current={active === item.href ? 'true' : undefined}
                    onClick={(event) => navigate(event, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <div className="hidden items-center gap-2.5 xl:flex">
              <span className="status-dot" aria-hidden="true" />
              <span className="font-sans text-xs text-mist">{site.availability}</span>
            </div>
            <MagneticButton
              href="#contact"
              variant="outline"
              size="sm"
              className="hidden lg:inline-flex"
              icon={<ArrowSwap className="h-3.5 w-3.5" />}
            >
              Let&apos;s talk
            </MagneticButton>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-[color,border-color,background-color,transform] duration-300 ease-expo hover:-translate-y-0.5 hover:border-paper/50 hover:bg-paper/[0.05] hover:text-paper"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
            <button
              ref={toggleRef}
              type="button"
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 items-center gap-2.5 rounded-full border border-paper/15 px-4 font-sans text-[0.8125rem] font-medium tracking-[-0.005em] text-paper transition-colors duration-300 hover:border-paper/50 lg:hidden"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="relative flex h-3 w-4 flex-col justify-center gap-[5px]" aria-hidden="true">
                <span
                  className={cn(
                    'h-px w-full bg-current transition-transform duration-500 ease-expo',
                    open && 'translate-y-[3px] rotate-45',
                  )}
                />
                <span
                  className={cn(
                    'h-px w-full bg-current transition-transform duration-500 ease-expo',
                    open && '-translate-y-[3px] -rotate-45',
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[64] flex flex-col overflow-y-auto bg-ink outline-none lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-24 h-[440px] w-[440px] rounded-full bg-ember/10 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="dot-grid pointer-events-none absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_70%)]"
            />

            <div className="shell relative flex min-h-full flex-col justify-between pb-8 pt-[96px]">
              <nav aria-label="Mobile">
                <ul>
                  {navItems.map((item, index) => (
                    <motion.li key={item.href} variants={menuItemVariants} className="border-b border-paper/10">
                      <a
                        href={item.href}
                        onClick={(event) => {
                          event.preventDefault()
                          navigateFromMenu(item.href)
                        }}
                        className="group flex items-center gap-4 py-4 sm:gap-6"
                      >
                        <span className="w-6 font-mono text-[10px] tracking-[0.04em] text-ember">0{index + 1}</span>
                        <span className="font-serif text-[clamp(2.7rem,12vw,4.8rem)] leading-[1.05] tracking-[-0.025em] text-paper transition-colors duration-300 group-hover:text-ember">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          strokeWidth={1.4}
                          className="ml-auto h-6 w-6 shrink-0 text-paper/35 transition-all duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-paper"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div variants={menuItemVariants} className="mt-12 space-y-7">
                <div className="flex items-center gap-3">
                  <span className="status-dot" aria-hidden="true" />
                  <span className="font-sans text-[0.8125rem] text-mist">{site.availability}</span>
                </div>
                <div className="space-y-2">
                  <p className="font-serif text-[1.1rem] italic text-ash">Say hello</p>
                  <a href={`mailto:${site.email}`} className="link-line break-all font-serif text-2xl italic text-paper sm:text-3xl">
                    {site.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/15 text-paper/80 transition-colors duration-300 hover:border-paper/60 hover:text-paper"
                    >
                      <SocialIcon label={social.label} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
