'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { FadeIn } from '@/components/motion/FadeIn'

export function KineticServices() {
  const { lang, t } = useI18n()

  return (
    <section className="rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] border-t border-border bg-surface/75 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <div className="container-editorial">
        <FadeIn y={36}>
          <div className="text-center mb-14 sm:mb-20">
            <p className="eyebrow-mono text-accent mb-3">
              {lang === 'en' ? 'Core Capabilities' : 'Expertises Clés'}
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-none text-foreground text-[clamp(2.75rem,8.5vw,7.5rem)]">
              {lang === 'en' ? 'Services' : 'Services'}
            </h2>
          </div>
        </FadeIn>

        <div className="mx-auto max-w-5xl divide-y divide-border border-y border-border">
          {profile.capabilities.map((cap, idx) => (
            <FadeIn key={cap.number} delay={idx * 0.08} y={26}>
              <Link
                href={`/work?discipline=${encodeURIComponent(cap.disciplineKey)}`}
                className="group flex flex-col gap-5 py-8 sm:py-10 md:flex-row md:items-center md:gap-12 transition-colors"
              >
                {/* Huge Kinetic Index Number */}
                <span className="font-display font-bold leading-none tracking-[-0.05em] text-foreground/90 transition-colors duration-300 group-hover:text-accent text-[clamp(2.75rem,7vw,5.75rem)] md:w-[150px] shrink-0">
                  {cap.number}
                </span>

                {/* Title + Description + Tags */}
                <div className="flex-1 space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-[clamp(1.15rem,2vw,1.75rem)] font-medium uppercase tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent">
                      {t(cap.title)}
                    </h3>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:ring-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={16} weight="regular" />
                    </span>
                  </div>

                  <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
                    {t(cap.description)}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-background px-2.5 py-1 font-mono text-[10.5px] text-muted ring-1 ring-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
