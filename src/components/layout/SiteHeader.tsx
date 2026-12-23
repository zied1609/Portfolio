'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Moon, Sun } from '@phosphor-icons/react'
import { useTheme } from '@/lib/theme'
import { useI18n } from '@/lib/i18n'
import { uiCopy } from '@/data/copy'
import { profile } from '@/data/profile'
import { assetPath } from '@/lib/assetPath'
import { cn } from '@/lib/cn'

export function SiteHeader() {
  const pathname = usePathname()
  const { theme, toggleTheme, mounted } = useTheme()
  const { lang, setLang, t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const navItems = [
    { href: '/work', label: t(uiCopy.nav.work), active: pathname.startsWith('/work') },
    { href: '/#process', label: t(uiCopy.nav.process), active: false },
    { href: '/about', label: t(uiCopy.nav.about), active: pathname === '/about' },
    { href: '/contact', label: t(uiCopy.nav.contact), active: pathname === '/contact' },
  ]

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-500 ease-clay',
          scrolled
            ? 'bg-background/85 backdrop-blur-xl border-b border-border/80'
            : 'bg-background/95 border-b border-transparent'
        )}
      >
        <div className="container-editorial flex h-[72px] items-center justify-between gap-4">
          {/* Brand Logo: ZX (Zied Experience) */}
          <Link
            href="/"
            aria-label="ZX — Zied Belghith (Zied Experience)"
            title="ZX — Zied Belghith (Zied Experience)"
            className="group inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
          >
            <img
              src={assetPath('/images/brand/zx-logo-black.png')}
              alt="ZX — Zied Experience"
              className="block h-6 sm:h-[26px] w-auto dark:hidden"
            />
            <img
              src={assetPath('/images/brand/zx-logo-white.png')}
              alt="ZX — Zied Experience"
              className="hidden h-6 sm:h-[26px] w-auto dark:block"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300',
                  item.active
                    ? 'text-accent bg-accent-soft'
                    : 'text-muted hover:text-foreground hover:bg-surface'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Controls + CTA */}
          <div className="flex items-center gap-2">
            {/* Bilingual Toggle EN / FR */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full bg-surface p-0.5 ring-1 ring-border"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-all duration-300',
                  lang === 'en'
                    ? 'bg-background text-foreground shadow-sm ring-1 ring-border/70'
                    : 'text-muted hover:text-foreground'
                )}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('fr')}
                className={cn(
                  'rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-all duration-300',
                  lang === 'fr'
                    ? 'bg-background text-foreground shadow-sm ring-1 ring-border/70'
                    : 'text-muted hover:text-foreground'
                )}
                aria-pressed={lang === 'fr'}
              >
                FR
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-foreground ring-1 ring-border transition-all duration-300 hover:ring-border-strong hover:text-accent active:scale-95"
            >
              {mounted ? (
                theme === 'dark' ? (
                  <Sun size={16} weight="regular" />
                ) : (
                  <Moon size={16} weight="regular" />
                )
              ) : (
                <Moon size={16} weight="regular" />
              )}
            </button>

            {/* Primary CTA (Desktop) */}
            <Link
              href="/contact"
              className="group hidden sm:inline-flex items-center gap-2 rounded-[18px] bg-foreground pl-4 pr-1.5 py-1.5 text-[13px] font-medium text-background transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-accent hover:text-accent-foreground active:scale-[0.97]"
            >
              <span>{t(uiCopy.nav.cta)}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-[12px] bg-background/15 transition-transform duration-300 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={13} weight="regular" />
              </span>
            </Link>

            {/* Mobile Hamburger Morph */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t(uiCopy.nav.close) : t(uiCopy.nav.menu)}
              aria-expanded={mobileOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-surface ring-1 ring-border md:hidden"
            >
              <span
                className={cn(
                  'absolute h-[1.5px] w-4 bg-foreground transition-transform duration-300 ease-spring',
                  mobileOpen ? 'translate-y-0 rotate-45' : '-translate-y-1'
                )}
              />
              <span
                className={cn(
                  'absolute h-[1.5px] w-4 bg-foreground transition-transform duration-300 ease-spring',
                  mobileOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1'
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[72px] z-30 flex flex-col justify-between bg-background/95 backdrop-blur-2xl px-6 py-10 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {[
                { href: '/', label: { en: 'Home', fr: 'Accueil' } },
                { href: '/work', label: uiCopy.nav.work },
                { href: '/#process', label: uiCopy.nav.process },
                { href: '/about', label: uiCopy.nav.about },
                { href: '/contact', label: uiCopy.nav.contact },
              ].map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between border-b border-border py-4 font-display text-3xl font-medium tracking-[-0.03em]',
                      pathname === item.href ? 'text-accent' : 'text-foreground'
                    )}
                  >
                    <span>{t(item.label)}</span>
                    <ArrowUpRight size={22} weight="light" className="text-muted" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4 pt-6 border-t border-border">
              <p className="eyebrow-mono">{t(profile.location)}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-medium text-foreground underline underline-offset-4 decoration-border-strong"
                >
                  {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent"
                >
                  LinkedIn <ArrowUpRight size={14} weight="light" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
