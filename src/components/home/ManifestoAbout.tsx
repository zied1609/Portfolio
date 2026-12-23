'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { FadeIn } from '@/components/motion/FadeIn'
import { AnimatedText } from '@/components/motion/AnimatedText'

export function ManifestoAbout() {
  const { lang } = useI18n()

  const statement =
    lang === 'en'
      ? 'I’m Zied Belghith (ZX — Zied Experience). Across 17 years and three continents, I bridge product design, brand identity, and AI design engineering—turning behavioral data and real GitHub prototypes into products that cut dev time by up to 60%.'
      : 'Je suis Zied Belghith (ZX — Zied Experience). Depuis 17 ans sur trois continents, je relie product design, identité de marque et design engineering IA — transformant les données et le code GitHub en produits livrés jusqu’à 60 % plus vite.'

  return (
    <section
      className="relative flex min-h-[62vh] items-center justify-center border-t border-border px-5 sm:px-8 md:px-10 py-20 md:py-28"
      style={{ overflowX: 'clip' }}
    >
      {/* Centered Wide Editorial Narrative (~3 lines on desktop) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center gap-9 sm:gap-11">
        <FadeIn delay={0} y={36}>
          <p className="eyebrow-mono text-accent mb-3">
            {lang === 'en'
              ? 'Zied Belghith · ZX (Zied Experience) · Montréal · Doha · Tunis'
              : 'Zied Belghith · ZX (Zied Experience) · Montréal · Doha · Tunis'}
          </p>
          <h2 className="hero-heading font-display font-bold uppercase tracking-[-0.04em] leading-none text-[clamp(2.75rem,8.5vw,7.5rem)]">
            {lang === 'en' ? 'About Me' : 'À Propos'}
          </h2>
        </FadeIn>

        <AnimatedText
          text={statement}
          className="w-full max-w-[1160px] font-display font-medium text-foreground text-[clamp(1.2rem,1.9vw,1.7rem)] leading-[1.5]"
        />

        <FadeIn delay={0.15} y={24}>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link href="/contact" className="btn-kinetic">
              <span>{lang === 'en' ? 'Contact Me' : 'Me Contacter'}</span>
              <ArrowUpRight size={15} weight="regular" />
            </Link>
            <Link href="/about" className="group btn-secondary">
              <span>{lang === 'en' ? 'Full bio & CV' : 'Parcours complet & CV'}</span>
              <span className="btn-icon-nest-subtle">
                <ArrowUpRight size={15} weight="regular" />
              </span>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
