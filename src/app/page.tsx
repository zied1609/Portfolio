'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { KineticHero } from '@/components/home/KineticHero'
import { ManifestoAbout } from '@/components/home/ManifestoAbout'
import { KineticServices } from '@/components/home/KineticServices'
import { StickyProjectsStack } from '@/components/home/StickyProjectsStack'
import { AiWorkbench } from '@/components/home/AiWorkbench'
import { Reveal } from '@/components/ui/Reveal'
import { AnimatedKpi } from '@/components/motion/AnimatedKpi'
import { assetPath } from '@/lib/assetPath'

const brandLogos = [
  { name: 'Bonjour-santé', src: '/images/logos/bonjour-sante.webp', height: 'h-7' },
  { name: 'beIN SPORTS', src: '/images/logos/bein.svg', height: 'h-6' },
  { name: 'Tootelo Innovation', src: '/images/logos/tootelo.webp', height: 'h-7' },
  { name: 'Bloop360', src: '/images/logos/bloop360.webp', height: 'h-7' },
  { name: 'FIFA', src: '/images/logos/fifa.svg', height: 'h-6' },
  { name: 'Coca-Cola', src: '/images/logos/cocacola.svg', height: 'h-7' },
  { name: 'Orange', src: '/images/logos/orange.svg', height: 'h-6' },
  { name: 'McCafé / McDonald’s', src: '/images/logos/mcdonalds.svg', height: 'h-6' },
  { name: 'Sony', src: '/images/logos/sony.svg', height: 'h-5' },
  { name: 'Apple', src: '/images/logos/apple.svg', height: 'h-6' },
  { name: 'Shell', src: '/images/logos/shell.svg', height: 'h-7' },
  { name: 'LG', src: '/images/logos/lg.svg', height: 'h-6' },
  { name: 'Fanta', src: '/images/logos/fanta.svg', height: 'h-7' },
  { name: 'Fiat', src: '/images/logos/fiat.svg', height: 'h-6' },
  { name: 'Western Union', src: '/images/logos/westernunion.svg', height: 'h-6' },
]

export default function HomePage() {
  const { lang, t } = useI18n()

  const homeKpis = [
    {
      value: 17,
      suffix: '+',
      label: lang === 'en' ? 'Years across 3 continents' : 'Ans sur 3 continents',
      detail: 'Montréal · Doha · Tunis',
      barPercent: 94,
    },
    {
      value: 60,
      prefix: '-',
      suffix: '%',
      label: lang === 'en' ? 'Development time' : 'Temps de développement',
      detail: lang === 'en' ? 'Prototype-first in real code' : 'Prototype-first dans le vrai code',
      barPercent: 86,
    },
    {
      value: 3.5,
      decimals: 1,
      suffix: 'M+',
      label: lang === 'en' ? 'Annual platform users' : 'Utilisateurs annuels',
      detail: 'Bonjour-santé.ca',
      barPercent: 96,
    },
    {
      value: 17,
      label: lang === 'en' ? 'Creative awards' : 'Prix créatifs',
      detail: "Dubai Lynx · 16× Pros d'Or",
      barPercent: 100,
    },
  ]

  return (
    <div style={{ overflowX: 'clip' }}>
      {/* 1. KINETIC HERO + ALL 37 PORTFOLIO PROJECTS DUAL-ROW SCROLL MARQUEE */}
      <KineticHero />

      {/* 2. SCROLL-ANIMATED KPI SHOWCASE + TRUSTED BRANDS */}
      <section className="border-t border-border bg-surface/40 py-14 md:py-20">
        <div className="container-editorial space-y-12">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {homeKpis.map((kpi, idx) => (
              <AnimatedKpi key={kpi.label} item={kpi} delay={idx * 0.08} />
            ))}
          </div>

          {/* Centered Continuous Brand Logo Carousel */}
          <div className="border-t border-border pt-10 text-center">
            <p className="eyebrow-mono mb-6">{t(uiCopy.sections.trustedBy)}</p>

            <div className="relative mx-auto max-w-5xl overflow-hidden py-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-background via-background/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-background via-background/70 to-transparent"
              />

              <div className="animate-logo-marquee flex w-max items-center gap-12 sm:gap-16">
                {[...brandLogos, ...brandLogos].map((brand, i) => (
                  <div
                    key={`${brand.name}-${i}`}
                    title={brand.name}
                    className="flex shrink-0 items-center justify-center"
                  >
                    <img
                      src={assetPath(brand.src)}
                      alt={brand.name}
                      loading="lazy"
                      className={`${brand.height} w-auto max-w-[130px] object-contain brightness-0 opacity-60 transition-opacity duration-200 hover:opacity-100 dark:invert dark:opacity-70 dark:hover:opacity-100`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO ABOUT — Character-by-Character Scroll Reveal + Corner Artifacts */}
      <ManifestoAbout />

      {/* 4. CURVED-TOP SERVICES — Bold Numbered Editorial Capabilities */}
      <KineticServices />

      {/* 5. STICKY-STACKING FLAGSHIP PROJECTS (Dark Obsidian Contrast Band + Dark KPIs) */}
      <StickyProjectsStack />

      {/* 6. SIGNATURE AI DESIGN ENGINEERING WORKBENCH (Live Tokens & Claude Code Skills) */}
      <AiWorkbench />

      {/* 7. CLOSING EDITORIAL CTA */}
      <section className="border-t border-border bg-surface/50 py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="max-w-3xl space-y-6">
              <p className="eyebrow-mono text-accent">{t(uiCopy.sections.closingEyebrow)}</p>
              <h2 className="display-section text-foreground">
                {t(uiCopy.sections.closingTitle)}
              </h2>
              <p className="max-w-xl text-[16px] leading-relaxed text-muted">
                {t(uiCopy.sections.closingSubtitle)}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link href="/contact" className="btn-kinetic">
                  <span>{t(uiCopy.hero.ctaSecondary)}</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
                <a href={`mailto:${profile.email}`} className="group btn-secondary">
                  <span>{profile.email}</span>
                  <span className="btn-icon-nest-subtle">
                    <ArrowUpRight size={15} weight="regular" />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
