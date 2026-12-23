'use client'

import React, { Suspense, useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useI18n } from '@/lib/i18n'
import {
  disciplineMeta,
  matchesDiscipline,
  projects,
  type Discipline,
} from '@/data/projects'
import { uiCopy } from '@/data/copy'
import { ProjectCard } from '@/components/work/ProjectCard'
import { cn } from '@/lib/cn'

const validFilters = new Set<string>([
  'All',
  'Web',
  'Mobile',
  'SaaS',
  'API',
  'Branding',
  'Campaigns',
])

function WorkArchiveContent() {
  const { t } = useI18n()
  const searchParams = useSearchParams()
  const router = useRouter()

  const paramDiscipline = searchParams.get('discipline')
  const initialFilter: Discipline | 'All' =
    paramDiscipline && validFilters.has(paramDiscipline)
      ? (paramDiscipline as Discipline | 'All')
      : 'All'

  const [activeFilter, setActiveFilter] = useState<Discipline | 'All'>(initialFilter)

  useEffect(() => {
    if (paramDiscipline && validFilters.has(paramDiscipline)) {
      setActiveFilter(paramDiscipline as Discipline | 'All')
    } else if (!paramDiscipline) {
      setActiveFilter('All')
    }
  }, [paramDiscipline])

  const handleSelectFilter = (next: Discipline | 'All') => {
    setActiveFilter(next)
    if (next === 'All') {
      router.replace('/work', { scroll: false })
    } else {
      router.replace(`/work?discipline=${encodeURIComponent(next)}`, { scroll: false })
    }
  }

  const filtered = projects
    .filter((p) => matchesDiscipline(p, activeFilter))
    .sort((a, b) => a.order - b.order)

  return (
    <div className="pt-14 pb-24 md:pt-20 md:pb-32">
      <div className="container-editorial">
        {/* Header */}
        <div className="max-w-3xl space-y-5">
          <p className="eyebrow-mono text-accent">{t(uiCopy.work.eyebrow)}</p>
          <h1 className="display-page text-foreground">{t(uiCopy.work.title)}</h1>
          <p className="max-w-[60ch] text-[17px] leading-relaxed text-muted">
            {t(uiCopy.work.subtitle)}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-y border-border py-5 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-2"
          >
            {disciplineMeta.map((item) => {
              const count = projects.filter((p) => matchesDiscipline(p, item.key)).length
              const isActive = activeFilter === item.key
              return (
                <button
                  key={item.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(item.key)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-[18px] px-4 py-2 text-[13px] font-medium transition-all duration-300',
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-[0_6px_18px_rgba(37,99,235,0.28)]'
                      : 'bg-surface text-muted ring-1 ring-border hover:text-foreground hover:ring-border-strong'
                  )}
                >
                  <span>{t(item.label)}</span>
                  <span
                    className={cn(
                      'font-mono text-[10.5px]',
                      isActive ? 'text-white/80' : 'text-subtle'
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="font-mono text-[11.5px] text-subtle shrink-0">
            {t(uiCopy.work.showing)} {filtered.length} {t(uiCopy.work.of)} {projects.length}{' '}
            {t(uiCopy.work.projectsWord)}
          </p>
        </div>

        {/* Filtered Individual Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'mt-14 grid gap-x-8 gap-y-14',
              filtered.length === 1
                ? 'grid-cols-1'
                : filtered.length === 2
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            )}
          >
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant={filtered.length === 1 ? 'wide' : 'standard'}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function WorkPage() {
  return (
    <Suspense fallback={<div className="container-editorial py-24" />}>
      <WorkArchiveContent />
    </Suspense>
  )
}
