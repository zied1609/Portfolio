'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { projects, type Project } from '@/data/projects'
import { uiCopy } from '@/data/copy'
import { Reveal } from '@/components/ui/Reveal'

interface CaseStudyViewProps {
  project: Project
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const { t } = useI18n()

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

        {/* Editorial Case Study Header — Clean, High-Contrast, Zero Washed Overlay */}
        <header className="mt-8 max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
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
          </div>

          <h1 className="display-page text-foreground">{project.title}</h1>

          <p className="max-w-[64ch] text-[18px] sm:text-[20px] leading-[1.55] text-muted">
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

        {/* Structured Metadata Grid */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-border py-7 md:grid-cols-4">
          <div className="space-y-1">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.client)}</p>
            <p className="text-[14.5px] font-medium text-foreground">{project.client}</p>
          </div>
          <div className="space-y-1">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.role)}</p>
            <p className="text-[14.5px] font-medium text-foreground">{t(project.role)}</p>
          </div>
          <div className="space-y-1">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.year)}</p>
            <p className="text-[14.5px] font-medium text-foreground">{project.year}</p>
          </div>
          <div className="space-y-1">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.discipline)}</p>
            <p className="text-[14.5px] font-medium text-foreground">{project.discipline}</p>
          </div>
        </div>

        {/* Clean Framed Hero Artifact */}
        <div className="mt-12 bezel-outer">
          <div className="bezel-inner bg-surface">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Editorial Body + Deliverables Sidebar */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-12">
            <Reveal>
              <section className="space-y-3">
                <p className="eyebrow-mono text-accent">{t(uiCopy.caseStudy.overview)}</p>
                <p className="text-[16.5px] leading-[1.75] text-foreground/90">
                  {t(project.overview)}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section className="space-y-3 border-t border-border pt-10">
                <p className="eyebrow-mono">{t(uiCopy.caseStudy.challenge)}</p>
                <p className="text-[16px] leading-[1.75] text-muted">
                  {t(project.challenge)}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section className="space-y-3 border-t border-border pt-10">
                <p className="eyebrow-mono">{t(uiCopy.caseStudy.approach)}</p>
                <p className="text-[16px] leading-[1.75] text-muted">
                  {t(project.approach)}
                </p>
              </section>
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-8 rounded-[1.5rem] bg-surface p-6 sm:p-8 ring-1 ring-border">
              <div className="space-y-4">
                <p className="eyebrow-mono">{t(uiCopy.caseStudy.deliverables)}</p>
                <ul className="space-y-3">
                  {project.deliverables.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-start gap-3 text-[14.5px] leading-snug text-foreground"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <Check size={11} weight="bold" />
                      </span>
                      <span>{t(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-6 space-y-3">
                <p className="eyebrow-mono">{t(uiCopy.caseStudy.tools)}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-background px-3 py-1 font-mono text-[11px] text-muted ring-1 ring-border"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Visual Documentation Gallery */}
        {project.galleryImages.length > 0 && (
          <section className="mt-20 md:mt-24 space-y-8 border-t border-border pt-16">
            <p className="eyebrow-mono">{t(uiCopy.caseStudy.gallery)}</p>
            <div className="space-y-8">
              {project.galleryImages.map((img, i) => (
                <Reveal key={img} delay={i * 0.06}>
                  <div className="overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-border">
                    <img
                      src={img}
                      alt={`${project.title} — screen ${i + 1}`}
                      loading="lazy"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Next Project Band */}
        {nextProject && (
          <section className="mt-20 md:mt-28 border-t border-border pt-14">
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-6 rounded-[1.75rem] bg-surface p-8 sm:p-10 ring-1 ring-border transition-all duration-500 ease-clay hover:ring-border-strong md:flex-row md:items-center"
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
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border transition-all duration-500 ease-spring group-hover:bg-accent group-hover:text-accent-foreground group-hover:ring-accent group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight size={22} weight="regular" />
              </span>
            </Link>
          </section>
        )}
      </div>
    </article>
  )
}
