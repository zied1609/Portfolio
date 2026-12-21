'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { FadeIn } from '@/components/motion/FadeIn'
import { AnimatedText } from '@/components/motion/AnimatedText'
import { Magnet } from '@/components/motion/Magnet'
import { assetPath } from '@/lib/assetPath'

const cornerArtifacts = [
  {
    src: assetPath('/images/marquee/01-bonjour-sante.webp'),
    alt: 'Bonjour-santé.ca',
    pos: 'top-[7%] left-[2%] xl:left-[4%]',
    x: -70,
    delay: 0.1,
    rotate: '-rotate-3',
  },
  {
    src: assetPath('/images/marquee/02-bloop360.webp'),
    alt: 'Bloop360',
    pos: 'bottom-[9%] left-[4%] xl:left-[7%]',
    x: -70,
    delay: 0.2,
    rotate: 'rotate-2',
  },
  {
    src: assetPath('/images/marquee/07-tod-branding.webp'),
    alt: 'TOD Brand Identity',
    pos: 'top-[8%] right-[2%] xl:right-[4%]',
    x: 70,
    delay: 0.15,
    rotate: 'rotate-3',
  },
  {
    src: assetPath('/images/marquee/30-bein-fifa-world-cup-russia-2018.webp'),
    alt: 'beIN FIFA World Cup Broadcast',
    pos: 'bottom-[9%] right-[4%] xl:right-[7%]',
    x: 70,
    delay: 0.25,
    rotate: '-rotate-2',
  },
]

export function ManifestoAbout() {
  const { lang } = useI18n()

  const statement =
    lang === 'en'
      ? 'With 17 years across three continents, I bridge product design, brand identity, and AI design engineering—turning behavioral data and real GitHub prototypes into calm, shippable products that cut development time by up to 60%.'
      : 'Avec 17 ans d’expérience sur trois continents, je relie product design, identité de marque et design engineering IA — transformant les données comportementales et des prototypes dans le vrai code GitHub en produits livrables qui réduisent le temps de développement jusqu’à 60 %.'

  return (
    <section
      className="relative flex min-h-[78vh] items-center justify-center border-t border-border px-5 sm:px-8 md:px-10 py-24 md:py-32"
      style={{ overflowX: 'clip' }}
    >
      {/* 4 Floating Corner Artifacts on Wide Desktop — Real Portfolio Works */}
      {cornerArtifacts.map((art) => (
        <div
          key={art.alt}
          className={`pointer-events-none hidden lg:block absolute ${art.pos} z-0`}
        >
          <FadeIn delay={art.delay} x={art.x} y={0} duration={0.9}>
            <div
              className={`w-[150px] xl:w-[195px] aspect-[4/3] overflow-hidden rounded-2xl bg-surface p-1 ring-1 ring-border shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${art.rotate}`}
            >
              <img
                src={art.src}
                alt={art.alt}
                loading="lazy"
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
          </FadeIn>
        </div>
      ))}

      {/* Centered Editorial Narrative with Scroll-Driven Character Reveal */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center gap-10 sm:gap-12">
        <FadeIn delay={0} y={36}>
          <p className="eyebrow-mono text-accent mb-3">
            {lang === 'en' ? '17 Years · Montréal · Doha · Tunis' : '17 Ans · Montréal · Doha · Tunis'}
          </p>
          <h2 className="hero-heading font-display font-bold uppercase tracking-[-0.04em] leading-none text-[clamp(2.75rem,8.5vw,7.5rem)]">
            {lang === 'en' ? 'About Me' : 'À Propos'}
          </h2>
        </FadeIn>

        <AnimatedText
          text={statement}
          className="max-w-[660px] font-display font-medium text-foreground text-[clamp(1.1rem,2.1vw,1.65rem)] leading-[1.55]"
        />

        <FadeIn delay={0.15} y={24}>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Magnet padding={100} strength={3.2}>
              <Link href="/contact" className="btn-kinetic">
                <span>{lang === 'en' ? 'Contact Me' : 'Me Contacter'}</span>
                <ArrowUpRight size={15} weight="regular" />
              </Link>
            </Magnet>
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
