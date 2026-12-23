import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import RollText from './motion/RollText'
import Magnetic from './motion/Magnetic'
import ThemeToggle from './ThemeToggle'
import { useLenis } from '../lib/lenis'
import { socials } from '../data/links'
import { EASE_OUT_EXPO } from '../lib/motion'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Academia', href: '#academia' },
  { label: 'Music', href: '#music' },
  { label: 'Photography', href: '#photography' },
  { label: 'Contact', href: '#contact' },
]

/**
 * `section` is for pages other than the front page: the front-page section the
 * page belongs to. It stays marked as active, and every link leads back to the
 * front page ('/#work') instead of scrolling.
 */
export default function Nav({ section }: { section?: string }) {
  const lenis = useLenis()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [inView, setInView] = useState('')
  const active = section ?? inView
  const to = (href: string) => (section ? `/${href}` : href)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)
  const { scrollY } = useScroll()

  // Compact the bar once scrolled; tuck it away on scroll-down, bring it
  // back on scroll-up.
  useMotionValueEvent(scrollY, 'change', y => {
    setScrolled(y > 40)
    const dy = y - lastY.current
    if (y > 200 && dy > 4) setHidden(true)
    else if (dy < -4 || y <= 200) setHidden(false)
    if (y < 120) setInView('')
    lastY.current = y
  })

  useEffect(() => {
    const sections = links.map(l => document.querySelector(l.href))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setInView(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach(s => s && observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // The menu only exists below lg (six links don't fit a portrait tablet). Close it when the screen grows past that
  // (tablet rotated, window resized); otherwise it stays "open" while hidden
  // and keeps the page locked. Esc closes it too.
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => {
      if (desktop.matches) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Freeze the page while the mobile menu is open. Only ever *stop* here and
  // restore on cleanup, so this never overrides the intro's own scroll lock.
  useEffect(() => {
    if (!lenis || !open) return
    lenis.stop()
    return () => lenis.start()
  }, [lenis, open])

  const goTo = (e: MouseEvent, href: string) => {
    setOpen(false)
    if (section) return // a normal link to the front page
    e.preventDefault()
    lenis?.start()
    lenis?.scrollTo(href, { duration: 1.4, easing: t => 1 - Math.pow(1 - t, 4) })
  }

  return (
    <>
      <motion.nav
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-500 ${
          open
            ? 'border-transparent text-[#fafaf8]'
            : scrolled
              ? 'bg-bg/85 backdrop-blur-md border-line text-ink'
              : 'border-transparent text-ink'
        }`}
      >
        <div
          className={`flex items-center justify-between px-6 md:px-10 transition-[padding] duration-500 ease-[cubic-bezier(.19,1,.22,1)] ${
            scrolled && !open ? 'py-3' : 'py-5'
          }`}
        >
          {/* Name */}
          <a
            href={to('#top')}
            className="group font-display font-bold uppercase tracking-tight text-lg text-current"
            onClick={open ? e => goTo(e, '#top') : undefined}
          >
            <RollText text="Yilong Tang" />
          </a>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Desktop links */}
            <div className="hidden lg:flex items-center gap-8">
              {links.slice(0, -1).map(link => {
                const isActive = active === link.href
                return (
                  <a
                    key={link.href}
                    href={to(link.href)}
                    className={`group relative py-1 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-500 ${
                      isActive ? 'text-ink' : 'text-ink/65 hover:text-ink'
                    }`}
                  >
                    <RollText text={link.label} />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-accent"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                )
              })}
              <Magnetic strength={0.35}>
                <a
                  href={to('#contact')}
                  className="group inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2 border border-ink rounded-full transition-colors duration-500 ease-[cubic-bezier(.19,1,.22,1)] hover:bg-ink hover:text-bg"
                >
                  <RollText text="Contact" />
                </a>
              </Magnetic>
            </div>

            <ThemeToggle />

            {/* Mobile toggle */}
            <button
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(o => !o)}
              className="lg:hidden -mr-2.5 flex size-11 flex-col items-center justify-center gap-1.5 text-current"
            >
              <span className={`ham-bar ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`ham-bar ${open ? 'opacity-0' : ''}`} />
              <span className={`ham-bar ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu — ellipse clip reveal from the top edge.
          Scrolls on its own when it doesn't fit (landscape phones); the inner
          mt-auto keeps it bottom-aligned without cutting off the top. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 lg:hidden flex flex-col overflow-y-auto overscroll-contain bg-[#0a0a0a] text-[#fafaf8] px-6 pb-10 pt-24"
            initial={{ clipPath: 'ellipse(160% 0% at 50% 0%)' }}
            animate={{ clipPath: 'ellipse(160% 130% at 50% 0%)' }}
            exit={{ clipPath: 'ellipse(160% 0% at 50% 0%)' }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          >
            <nav className="mt-auto flex flex-col">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={to(link.href)}
                  onClick={e => goTo(e, link.href)}
                  className="group flex items-baseline gap-4 py-2 display text-[clamp(1.6rem,min(11vw,7.5svh),2.6rem)] leading-none"
                  initial={{ y: 48, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 0.18 + i * 0.06, duration: 0.8, ease: EASE_OUT_EXPO } }}
                  exit={{ y: 24, opacity: 0, transition: { duration: 0.3 } }}
                >
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-accent tabular-nums">
                    0{i + 1}
                  </span>
                  <span className={active === link.href ? 'text-accent' : ''}>{link.label}</span>
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#fafaf8]/70"
                >
                  <RollText text={s.label} />
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
