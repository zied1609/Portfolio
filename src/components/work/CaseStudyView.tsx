'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { projects, type Project } from '@/data/projects'
import { uiCopy } from '@/data/copy'
import { AnimatedKpi } from '@/components/motion/AnimatedKpi'
import { GalleryLightbox } from '@/components/work/GalleryLightbox'

interface CaseStudyViewProps {
  project: Project
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const { lang, t } = useI18n()

  const ordered = [...projects].sort((a, b) => a.order - b.order)
  const currentIndex = ordered.findIndex((p) => p.slug === project.slug)
  const nextProject = ordered[(currentIndex + 1) % ordered.length]

  return (
    <article className="pt-10 pb-24 md:pt-14 md:pb-32">
      <div className="container-editorial">
        {/* Back Link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} weight="regular" />
          <span>{t(uiCopy.caseStudy.backToWork)}</span>
        </Link>

        {/* Compact Editorial Header — Less Text, Maximum Impact */}
        <header className="mt-7 max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="rounded-full bg-accent-soft px-3 py-1 text-accent font-medium">
              {project.discipline}
            </span>
            {project.secondaryDisciplines?.map((sec) => (
              <span
                key={sec}
                className="rounded-full bg-surface px-3 py-1 text-muted ring-1 ring-border"
              >
                {sec}
              </span>
            ))}
            <span className="px-2 text-subtle">
              {project.client} · {project.year}
            </span>
          </div>

          <h1 className="display-page text-foreground">{project.title}</h1>

          <p className="max-w-[58ch] text-[17px] sm:text-[19px] leading-[1.55] text-muted">
            {t(project.summary)}
          </p>

          {project.liveUrl && (
            <div className="pt-1">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group btn-secondary"
              >
                <span>{t(uiCopy.caseStudy.visitLive)}</span>
                <span className="btn-icon-nest-subtle">
                  <ArrowUpRight size={15} weight="regular" />
                </span>
              </a>
            </div>
          )}
        </header>

        {/* Scroll-Animated Project KPIs */}
        {project.kpis.length > 0 && (
          <section
            aria-label="Project metrics"
            className={`mt-10 grid gap-4 ${
              project.kpis.length === 1
                ? 'grid-cols-1 sm:grid-cols-2 lg:max-w-md'
                : project.kpis.length === 2
                  ? 'grid-cols-2 lg:max-w-2xl'
                  : project.kpis.length === 3
                    ? 'grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {project.kpis.map((kpi, idx) => (
              <AnimatedKpi
                key={`${project.id}-kpi-${idx}`}
                delay={idx * 0.08}
                variant="compact"
                item={{
                  value: kpi.value,
                  prefix: kpi.prefix,
                  suffix: kpi.suffix,
                  decimals: kpi.decimals,
                  label: t(kpi.label),
                  detail: kpi.detail ? t(kpi.detail) : undefined,
                  barPercent: kpi.barPercent,
                }}
              />
            ))}
          </section>
        )}

        {/* Framed Hero Visual */}
        <div className="mt-10 bezel-outer">
          <div className="bezel-inner bg-surface">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Scannable 3-Card Brief (Less Text Walls) + Deliverables Strip */}
        <section className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-border space-y-2.5">
            <p className="eyebrow-mono text-accent">{t(uiCopy.caseStudy.overview)}</p>
            <p className="text-[14.5px] leading-relaxed text-foreground/90">
              {t(project.overview)}
            </p>
          </div>
          <div className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-border space-y-2.5">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.challenge)}</p>
            <p className="text-[14.5px] leading-relaxed text-muted">
              {t(project.challenge)}
            </p>
          </div>
          <div className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-border space-y-2.5">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.approach)}</p>
            <p className="text-[14.5px] leading-relaxed text-muted">
              {t(project.approach)}
            </p>
          </div>
        </section>

        {/* Deliverables & Tools Compact Row */}
        <section className="mt-6 flex flex-col justify-between gap-6 rounded-[1.5rem] border border-border bg-background p-6 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            {project.deliverables.map((item) => (
              <span
                key={item.en}
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-foreground"
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Check size={10} weight="bold" />
                </span>
                <span>{t(item)}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-surface px-3 py-1 font-mono text-[11px] text-muted ring-1 ring-border"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* Full-Width WebP Visual Documentation Gallery with Zoom Lightbox */}
        {project.galleryImages.length > 0 && (
          <section className="mt-16 md:mt-20 space-y-6 border-t border-border pt-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow-mono text-accent">
                {t(uiCopy.caseStudy.gallery)} ({project.galleryImages.length})
              </p>
              <p className="font-mono text-[11px] text-subtle">
                {lang === 'en'
                  ? 'Click any board to inspect full resolution (WebP)'
                  : 'Cliquez sur une planche pour zoomer en haute résolution (WebP)'}
              </p>
            </div>

            <GalleryLightbox images={project.galleryImages} title={project.title} />
          </section>
        )}

        {/* Next Project Band */}
        {nextProject && (
          <section className="mt-20 md:mt-24 border-t border-border pt-12">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-6 rounded-[1.75rem] bg-surface p-8 sm:p-10 ring-1 ring-border transition-[border-color,box-shadow] duration-200 hover:ring-border-strong md:flex-row md:items-center"
            >
              <div className="space-y-2">
                <p className="eyebrow-mono text-accent">
                  {t(uiCopy.caseStudy.nextProject)} · {nextProject.discipline}
                </p>
                <h2 className="display-section text-foreground transition-colors group-hover:text-accent">
                  {nextProject.title}
                </h2>
                <p className="max-w-xl text-[15px] text-muted">
                  {t(nextProject.tagline)}
                </p>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border transition-[transform,background-color,color,border-color] duration-200 group-hover:bg-accent group-hover:text-accent-foreground group-hover:ring-accent group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight size={22} weight="regular" />
              </span>
            </Link>
          </section>
        )}
      </div>
    </article>
  )
}
