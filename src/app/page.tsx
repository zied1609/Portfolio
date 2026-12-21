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
import { Magnet } from '@/components/motion/Magnet'

export default function HomePage() {
  const { t } = useI18n()

  return (
    <div style={{ overflowX: 'clip' }}>
      {/* 1. KINETIC HERO + ALL 37 PORTFOLIO PROJECTS DUAL-ROW SCROLL MARQUEE */}
      <KineticHero />

      {/* 2. VERIFIED CV METRICS & TRUSTED BRANDS BAND */}
      <section className="border-t border-border bg-surface/40 py-14 md:py-16">
        <div className="container-editorial space-y-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {profile.metrics.map((metric) => (
              <div key={metric.value} className="space-y-1.5">
                <p className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-foreground">
                  {metric.value}
                </p>
                <p className="text-[14px] font-medium text-foreground">
                  {t(metric.label)}
                </p>
                <p className="font-mono text-[11px] text-subtle">
                  {t(metric.detail)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-8">
            <p className="eyebrow-mono mb-5">{t(uiCopy.sections.trustedBy)}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {profile.trustedBrands.map((brand) => (
                <span
                  key={brand}
                  className="font-display text-[15px] font-medium tracking-[-0.015em] text-muted/85"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO ABOUT — Character-by-Character Scroll Reveal + Corner Artifacts */}
      <ManifestoAbout />

      {/* 4. CURVED-TOP SERVICES — Bold Numbered Editorial Capabilities */}
      <KineticServices />

      {/* 5. STICKY-STACKING FLAGSHIP PROJECTS (Dark Obsidian Contrast Band) */}
      <StickyProjectsStack />

      {/* 6. SIGNATURE AI DESIGN ENGINEERING WORKBENCH (Live Tokens & Claude Code Skills) */}
      <AiWorkbench />

      {/* 7. CLOSING EDITORIAL CTA */}
      <section className="border-t border-border bg-surface/50 py-24 md:py-32">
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
                <Magnet padding={100} strength={3.2}>
                  <Link href="/contact" className="btn-kinetic">
                    <span>{t(uiCopy.hero.ctaSecondary)}</span>
                    <ArrowUpRight size={15} weight="regular" />
                  </Link>
                </Magnet>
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
