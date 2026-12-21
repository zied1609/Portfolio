'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { featuredProjects } from '@/data/projects'
import { uiCopy } from '@/data/copy'
import { cn } from '@/lib/cn'

const showcaseIds = ['bonjour-sante', 'bloop360', 'otokee', 'tod-ui-system']

export function HeroShowcase() {
  const { t } = useI18n()
  const items = showcaseIds
    .map((id) => featuredProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const [activeIndex, setActiveIndex] = useState(0)
  const active = items[activeIndex] ?? items[0]

  if (!active) return null

  return (
    <div className="bezel-outer">
      <div className="bezel-inner">
        {/* Top Chrome Bar — Clean, Minimal, Product-Studio Feel */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-elevated px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {t(uiCopy.hero.showcaseLabel)}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Featured projects showcase"
            className="flex flex-wrap items-center gap-1"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'whitespace-nowrap rounded-full px-3 sm:px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300',
                    isSelected
                      ? 'bg-foreground text-background'
                      : 'text-muted hover:text-foreground hover:bg-surface'
                  )}
                >
                  {item.title.replace(' — UI & Design System', ' System')}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Unobstructed Product Visual Stage */}
        <Link
          href={`/work/${active.slug}`}
          className="group relative block aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-surface"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.heroImage}
              alt={active.title}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-clay group-hover:scale-[1.02]"
            />
          </AnimatePresence>
        </Link>

        {/* Bottom Caption Bar — Zero Overlay on Artwork */}
        <div className="flex flex-col justify-between gap-4 border-t border-border bg-background px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="text-accent font-medium">{active.discipline}</span>
              <span className="text-border-strong">/</span>
              <span className="text-muted">{active.client}</span>
              <span className="text-border-strong">/</span>
              <span className="text-subtle">{active.year}</span>
            </div>
            <p className="truncate text-[14.5px] font-medium text-foreground">
              {active.title} — <span className="font-normal text-muted">{t(active.tagline)}</span>
            </p>
          </div>

          <Link
            href={`/work/${active.slug}`}
            className="group inline-flex shrink-0 items-center gap-2 text-[13.5px] font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>{t(uiCopy.hero.viewCase)}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface ring-1 ring-border transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:ring-accent">
              <ArrowUpRight size={14} weight="regular" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}
