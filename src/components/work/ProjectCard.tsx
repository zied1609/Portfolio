'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/cn'

interface ProjectCardProps {
  project: Project
  variant?: 'wide' | 'standard'
  className?: string
}

export function ProjectCard({ project, variant = 'standard', className }: ProjectCardProps) {
  const { t } = useI18n()
  const isWide = variant === 'wide'

  return (
    <article className={cn('group flex flex-col', className)}>
      <Link href={`/work/${project.slug}`} className="block focus:outline-none">
        {/* Clean Uncluttered Image Frame — Zero text badges over the mockup */}
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-border/80 transition-all duration-500 ease-clay group-hover:ring-border-strong',
            isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
          )}
        >
          <img
            src={project.heroImage}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-clay group-hover:scale-[1.03]"
          />
        </div>

        {/* Editorial Metadata Below Frame */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.12em]">
              <span className="text-accent font-medium">{project.discipline}</span>
              <span className="text-border-strong">/</span>
              <span className="text-muted truncate max-w-[160px]">{project.client}</span>
              <span className="text-border-strong">/</span>
              <span className="text-subtle">{project.year}</span>
            </div>
            <h3 className="font-display text-lg sm:text-[20px] font-medium tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-accent">
              {project.title}
            </h3>
            <p className="line-clamp-2 text-[14px] leading-relaxed text-muted">
              {t(project.tagline)}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-surface text-foreground ring-1 ring-border transition-all duration-300 ease-spring group-hover:bg-[#2563EB] group-hover:text-white group-hover:ring-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <ArrowUpRight size={16} weight="regular" />
          </span>
        </div>
      </Link>
    </article>
  )
}
