'use client'

import React, { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { projects } from '@/data/projects'
import { FadeIn } from '@/components/motion/FadeIn'
import { AnimatedKpi } from '@/components/motion/AnimatedKpi'
import { assetPath } from '@/lib/assetPath'

interface StackedProjectData {
  number: string
  slug: string
  title: string
  category: string
  client: string
  year: string
  tagline: { en: string; fr: string }
  leftTop: string
  leftBottom: string
  rightMain: string
}

const stackedProjects: StackedProjectData[] = [
  {
    number: '01',
    slug: 'bonjour-sante',
    title: 'Bonjour-santé.ca',
    category: 'Web & AI Health',
    client: 'Tootelo Innovation',
    year: '2024–2026',
    tagline: {
      en: 'Healthcare platform redesign & regulated AI assistant for 3.5M+ annual users',
      fr: 'Refonte plateforme santé & assistant IA réglementé pour 3,5 M+ utilisateurs/an',
    },
    leftTop: '/images/projects/bonjour-sante-1.webp',
    leftBottom: '/images/projects/bonjour-sante-2.webp',
    rightMain: '/images/projects/bonjour-sante-hero.webp',
  },
  {
    number: '02',
    slug: 'bloop360',
    title: 'Bloop360',
    category: 'HR SaaS Platform',
    client: 'Bloop360',
    year: '2025–2026',
    tagline: {
      en: '360° peer feedback & multi-role HR analytics dashboards',
      fr: 'Plateforme SaaS RH d’évaluation 360° & analytics multirôles',
    },
    leftTop: '/images/projects/bloop360-1.webp',
    leftBottom: '/images/projects/job-search-hero.webp',
    rightMain: '/images/projects/bloop360-hero.webp',
  },
  {
    number: '03',
    slug: 'otokee',
    title: 'Otokee',
    category: 'Editorial Marketplace',
    client: 'Otokee Automotive',
    year: '2025',
    tagline: {
      en: 'Curated web marketplace and brand identity for classic & collector cars',
      fr: 'Marketplace éditoriale et identité visuelle pour voitures classiques',
    },
    leftTop: '/images/projects/otokee-1.webp',
    leftBottom: '/images/projects/mobile-app-hero.webp',
    rightMain: '/images/projects/otokee-hero.webp',
  },
  {
    number: '04',
    slug: 'tod-ui-system',
    title: 'TOD — UI & Brand System',
    category: 'OTT & Design System',
    client: 'beIN MEDIA GROUP',
    year: '2021–2023',
    tagline: {
      en: '0→1 brand universe, tokenized component system & streaming UI across 4 platforms',
      fr: 'Univers de marque 0→1, système par tokens et interface streaming multi-écrans',
    },
    leftTop: '/images/projects/tod-branding-hero.webp',
    leftBottom: '/images/projects/bein-connect-hero.webp',
    rightMain: '/images/projects/tod-ui-hero.webp',
  },
]

interface CardProps {
  item: StackedProjectData
  index: number
  total: number
  progress: MotionValue<number>
}

function StickyCard({ item, index, total, progress }: CardProps) {
  const { lang, t } = useI18n()
  const targetScale = 1 - (total - 1 - index) * 0.035
  const rangeStart = index / total
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale])

  return (
    <div className="sticky top-20 sm:top-24 mb-10 last:mb-0">
      <motion.article
        style={{
          scale,
          top: `${index * 24}px`,
          transformOrigin: 'top center',
        }}
        className="relative rounded-[28px] sm:rounded-[40px] md:rounded-[48px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-5 sm:p-7 md:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        {/* Top Row: Number, Metadata, Title & Ghost Pill CTA */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end pb-6 sm:pb-7 border-b border-white/10">
          <div className="flex items-end gap-4 sm:gap-6">
            <span className="font-display font-bold leading-none tracking-[-0.05em] text-[#D7E2EA]/90 text-[clamp(2.5rem,6vw,4.75rem)]">
              {item.number}
            </span>
            <div className="space-y-1 pb-0.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#60A5FA]">
                {item.category} · {item.client} · {item.year}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-white">
                {item.title}
              </h3>
              <p className="max-w-xl text-xs sm:text-sm text-zinc-400">
                {t(item.tagline)}
              </p>
            </div>
          </div>

          <Link href={`/work/${item.slug}`} className="btn-ghost-dark shrink-0 self-start sm:self-end">
            <span>{lang === 'en' ? 'Case Study' : 'Étude de cas'}</span>
            <ArrowUpRight size={15} weight="regular" />
          </Link>
        </div>

        {/* Bottom Row: 40% / 60% Multi-Image Collage (MotionSites Layout) */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Left Column (40% = 5 cols): 2 stacked images */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              href={`/work/${item.slug}`}
              className="group block overflow-hidden rounded-[20px] sm:rounded-[28px] bg-zinc-900 ring-1 ring-white/10 h-[150px] sm:h-[185px] lg:h-[210px]"
            >
              <img
                src={assetPath(item.leftTop)}
                alt={`${item.title} detail 1`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-clay group-hover:scale-[1.03]"
              />
            </Link>
            <Link
              href={`/work/${item.slug}`}
              className="group hidden md:block overflow-hidden rounded-[20px] sm:rounded-[28px] bg-zinc-900 ring-1 ring-white/10 h-[175px] lg:h-[225px]"
            >
              <img
                src={assetPath(item.leftBottom)}
                alt={`${item.title} detail 2`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-clay group-hover:scale-[1.03]"
              />
            </Link>
          </div>

          {/* Right Column (60% = 7 cols): 1 tall primary visual */}
          <Link
            href={`/work/${item.slug}`}
            className="group md:col-span-7 block overflow-hidden rounded-[20px] sm:rounded-[28px] bg-zinc-900 ring-1 ring-white/10 h-[230px] sm:h-[320px] md:h-full md:min-h-[380px] lg:min-h-[450px]"
          >
            <img
              src={assetPath(item.rightMain)}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-clay group-hover:scale-[1.03]"
            />
          </Link>
        </div>
      </motion.article>
    </div>
  )
}

export function StickyProjectsStack() {
  const { lang } = useI18n()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section className="relative z-10 -mt-8 sm:-mt-10 md:-mt-12 rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] bg-[#0C0C0C] text-[#F5F5F7] py-20 sm:py-24 md:py-32">
      <div className="container-editorial">
        <FadeIn y={36}>
          <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
              {lang === 'en' ? 'Flagship Platforms & Systems' : 'Plateformes & Systèmes Phares'}
            </p>
            <h2 className="hero-heading-dark font-display font-bold uppercase tracking-[-0.04em] leading-none text-[clamp(2.75rem,8.5vw,7.5rem)]">
              {lang === 'en' ? 'Projects' : 'Projets'}
            </h2>
          </div>
        </FadeIn>

        {/* Scroll-Animated Dark KPI Strip */}
        <div className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <AnimatedKpi
            variant="dark"
            delay={0}
            item={{
              value: projects.length,
              label: lang === 'en' ? 'Standalone project pages' : 'Pages projets individuelles',
              detail: lang === 'en' ? '100% HD WebP boards' : '100 % planches HD WebP',
              barPercent: 95,
            }}
          />
          <AnimatedKpi
            variant="dark"
            delay={0.08}
            item={{
              value: 36,
              label: lang === 'en' ? 'Marquee portfolio works' : 'Projets en vitrine',
              detail: lang === 'en' ? 'Platforms, OTT, Brand & 360°' : 'Plateformes, OTT, Marque & 360°',
              barPercent: 90,
            }}
          />
          <AnimatedKpi
            variant="dark"
            delay={0.16}
            item={{
              value: 100,
              suffix: 'M+',
              label: lang === 'en' ? 'FIFA World Cup reach' : 'Audience Coupe du Monde',
              detail: lang === 'en' ? 'beIN Broadcast Identity' : 'Identité Broadcast beIN',
              barPercent: 100,
            }}
          />
          <AnimatedKpi
            variant="dark"
            delay={0.24}
            item={{
              value: 4,
              label: lang === 'en' ? 'Multi-platform ecosystems' : 'Écosystèmes multi-écrans',
              detail: 'iOS · Android · Web · Smart TV',
              barPercent: 88,
            }}
          />
        </div>

        {/* Sticky Stacking Cards Container */}
        <div ref={containerRef} className="relative pb-8">
          {stackedProjects.map((item, idx) => (
            <StickyCard
              key={item.slug}
              item={item}
              index={idx}
              total={stackedProjects.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* Full Archive Link */}
        <div className="mt-16 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm text-zinc-400">
            {lang === 'en'
              ? `Want to filter all ${projects.length} curated UX, Product, Mobile, SaaS & Branding case studies?`
              : `Envie de filtrer les ${projects.length} études de cas UX, Produit, Mobile, SaaS & Branding ?`}
          </p>
          <Link href="/work" className="btn-ghost-dark">
            <span>
              {lang === 'en' ? `Explore all ${projects.length} case studies` : `Voir les ${projects.length} études de cas`}
            </span>
            <ArrowUpRight size={15} weight="regular" />
          </Link>
        </div>
      </div>
    </section>
  )
}
