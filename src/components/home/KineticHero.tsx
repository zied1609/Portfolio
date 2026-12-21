'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, DownloadSimple } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import {
  allMarqueeProjects,
  marqueeRowOne,
  marqueeRowTwo,
  type MarqueeProject,
} from '@/data/marquee'
import { FadeIn } from '@/components/motion/FadeIn'
import { Magnet } from '@/components/motion/Magnet'

function MarqueeTile({ item }: { item: MarqueeProject }) {
  const content = (
    <div className="group relative h-[165px] w-[260px] sm:h-[215px] sm:w-[340px] lg:h-[250px] lg:w-[400px] shrink-0 overflow-hidden rounded-2xl bg-surface ring-1 ring-border/80 transition-all duration-500 ease-clay hover:ring-accent/70">
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-clay group-hover:scale-[1.04]"
      />
      {/* Subtle Hover Caption Only — Zero Clutter at Rest */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3.5 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#93C5FD]">
            {item.category}
          </p>
          <p className="truncate font-display text-sm font-medium text-white">
            {item.title}
          </p>
        </div>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
          <ArrowUpRight size={13} weight="regular" />
        </span>
      </div>
    </div>
  )

  if (item.isInternal) {
    return (
      <Link href={item.href} className="block focus:outline-none">
        {content}
      </Link>
    )
  }

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="block focus:outline-none"
    >
      {content}
    </a>
  )
}

export function KineticHero() {
  const { lang, t } = useI18n()
  const marqueeRef = useRef<HTMLDivElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)
  const scrollOffsetRef = useRef(0)
  const autoDriftRef = useRef(0)

  // Zero-re-render 120fps kinetic loop (Emil Kowalski design-eng standard + prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const applyTransforms = () => {
      const combined = (scrollOffsetRef.current + autoDriftRef.current) % 2400
      const row1X = -1200 + combined * 0.45
      const row2X = -400 - combined * 0.45
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${row1X}px, 0, 0)`
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${row2X}px, 0, 0)`
      }
    }

    const onScroll = () => {
      if (!marqueeRef.current) return
      const rect = marqueeRef.current.getBoundingClientRect()
      const sectionTop = rect.top + window.scrollY
      scrollOffsetRef.current = (window.scrollY - sectionTop + window.innerHeight) * 0.32
      applyTransforms()
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    if (prefersReduced) {
      return () => window.removeEventListener('scroll', onScroll)
    }

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      if (!pausedRef.current) {
        autoDriftRef.current = (autoDriftRef.current + dt * 0.028) % 3600
        applyTransforms()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const row1Items = [...marqueeRowOne, ...marqueeRowOne, ...marqueeRowOne]
  const row2Items = [...marqueeRowTwo, ...marqueeRowTwo, ...marqueeRowTwo]

  return (
    <section
      className="relative flex flex-col justify-between pt-8 sm:pt-10 pb-14 sm:pb-16"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Hero Typography Stage */}
      <div className="container-editorial">
        <FadeIn immediate delay={0} y={-16} duration={0.6}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-surface px-4 py-1.5 ring-1 ring-border">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-accent animate-pulse-dot"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] tracking-[0.04em] text-muted">
                {t(profile.availability)}
              </span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
              <span className="text-accent font-medium">{allMarqueeProjects.length}</span>
              <span>
                {lang === 'en'
                  ? 'Projects · Product, Branding, Broadcast & Campaigns'
                  : 'Projets · Produit, Branding, Broadcast & Campagnes'}
              </span>
            </span>
          </div>
        </FadeIn>

        {/* Massive MotionSites-Inspired Architectural Gradient Heading */}
        <div className="mt-5 sm:mt-4 overflow-hidden">
          <FadeIn immediate delay={0.12} y={40} duration={0.75}>
            <h1 className="hero-heading w-full font-display font-bold uppercase tracking-[-0.045em] leading-[0.94] text-[12.2vw] sm:text-[11.5vw] lg:text-[10.8vw] whitespace-nowrap select-none">
              {lang === 'en' ? 'HI, I’M ZIED' : 'HI, I’M ZIED'}
            </h1>
          </FadeIn>
        </div>

        {/* Hero Statement + Magnetic CTA Row */}
        <div className="mt-6 sm:mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <FadeIn immediate delay={0.28} y={20} duration={0.65}>
            <div className="space-y-2 max-w-[540px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                {t(profile.role)} · Design that ships.
              </p>
              <p className="text-[15px] sm:text-[17px] leading-[1.55] text-muted font-normal">
                {lang === 'en'
                  ? '17 years across 3 continents crafting AI-integrated SaaS, web & mobile products, global broadcast identities, and award-winning brand campaigns.'
                  : '17 ans sur 3 continents à concevoir des plateformes SaaS IA, produits web & mobiles, identités broadcast mondiales et campagnes de marque primées.'}
              </p>
            </div>
          </FadeIn>

          <FadeIn immediate delay={0.4} y={20} duration={0.65}>
            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={120} strength={3.2}>
                <Link href="/contact" className="btn-kinetic">
                  <span>{lang === 'en' ? 'Contact Me' : 'Me Contacter'}</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
              </Magnet>

              <Link href="/work" className="group btn-secondary">
                <span>{lang === 'en' ? 'UX & Product Work' : 'Projets UX & Produit'}</span>
                <span className="btn-icon-nest-subtle">
                  <ArrowUpRight size={15} weight="regular" />
                </span>
              </Link>

              <a
                href={profile.cvFiles[lang]}
                download
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:text-accent"
              >
                <DownloadSimple size={15} weight="regular" />
                <span>CV</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* FULL-PORTFOLIO DUAL-ROW KINETIC MARQUEE (ALL 37 PROJECTS) */}
      <FadeIn immediate delay={0.48} y={28} duration={0.8} className="mt-10 sm:mt-12">
        <div
          ref={marqueeRef}
          onMouseEnter={() => {
            pausedRef.current = true
          }}
          onMouseLeave={() => {
            pausedRef.current = false
          }}
          className="relative w-full space-y-3 py-2"
          style={{ overflowX: 'clip' }}
        >
          {/* Edge Fade Vignettes (Theme-Aware) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-background to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-background to-transparent"
          />

          {/* Row 1 — Moves RIGHT on scroll */}
          <div
            ref={row1Ref}
            className="flex items-center gap-3"
            style={{
              transform: 'translate3d(-1200px, 0, 0)',
              willChange: 'transform',
            }}
          >
            {row1Items.map((item, i) => (
              <MarqueeTile key={`r1-${item.id}-${i}`} item={item} />
            ))}
          </div>

          {/* Row 2 — Moves LEFT on scroll */}
          <div
            ref={row2Ref}
            className="flex items-center gap-3"
            style={{
              transform: 'translate3d(-400px, 0, 0)',
              willChange: 'transform',
            }}
          >
            {row2Items.map((item, i) => (
              <MarqueeTile key={`r2-${item.id}-${i}`} item={item} />
            ))}
          </div>
        </div>

        {/* Subtle Caption Below Marquee */}
        <div className="container-editorial mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-subtle">
          <span>
            {lang === 'en'
              ? `All ${allMarqueeProjects.length} portfolio works — hover to pause, click any project to explore`
              : `Les ${allMarqueeProjects.length} projets du portfolio — survolez pour mettre en pause, cliquez pour explorer`}
          </span>
          <span>
            {lang === 'en' ? 'Scroll to shift rows ↔' : 'Scrollez pour animer les rangées ↔'}
          </span>
        </div>
      </FadeIn>
    </section>
  )
}
