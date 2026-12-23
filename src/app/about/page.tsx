'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, DownloadSimple, Trophy, Certificate, GraduationCap } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { Reveal } from '@/components/ui/Reveal'
import { AnimatedKpi } from '@/components/motion/AnimatedKpi'

export default function AboutPage() {
  const { lang, t } = useI18n()

  const aboutKpis = [
    {
      value: 17,
      suffix: '+',
      label: lang === 'en' ? 'Years across 3 continents' : 'Ans sur 3 continents',
      detail: 'Montréal · Doha · Tunis',
      barPercent: 94,
    },
    {
      value: 60,
      prefix: '-',
      suffix: '%',
      label: lang === 'en' ? 'Development time' : 'Temps de développement',
      detail: lang === 'en' ? 'Prototype-first in real code' : 'Prototype-first dans le vrai code',
      barPercent: 86,
    },
    {
      value: 3.5,
      decimals: 1,
      suffix: 'M+',
      label: lang === 'en' ? 'Annual platform users' : 'Utilisateurs annuels',
      detail: 'Bonjour-santé.ca',
      barPercent: 96,
    },
    {
      value: 17,
      label: lang === 'en' ? 'Creative awards' : 'Prix créatifs',
      detail: "Dubai Lynx · 16× Pros d'Or",
      barPercent: 100,
    },
  ]

  return (
    <div className="pt-14 pb-24 md:pt-20 md:pb-32">
      <div className="container-editorial">
        {/* Intro Header */}
        <section className="max-w-4xl space-y-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="eyebrow-mono text-accent">
              {profile.name} · ZX (Zied Experience)
            </p>
            <span className="text-border-strong">/</span>
            <p className="eyebrow-mono text-subtle">{t(uiCopy.about.eyebrow)}</p>
          </div>
          <h1 className="display-page text-foreground">{t(uiCopy.about.title)}</h1>
          <p className="font-display text-[19px] sm:text-[21px] font-medium tracking-[-0.015em] text-foreground/90">
            {lang === 'en'
              ? `${profile.name} — Senior Product Designer & Design Engineer (AI), founder of ZX (Zied Experience).`
              : `${profile.name} — Senior Product Designer & Design Engineer (IA), créateur de ZX (Zied Experience).`}
          </p>

          <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2">
            <p className="text-[16px] leading-[1.7] text-muted">{t(uiCopy.about.bio1)}</p>
            <p className="text-[16px] leading-[1.7] text-muted">{t(uiCopy.about.bio2)}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href={profile.cvFiles.en} download className="group btn-primary">
              <span>{t(uiCopy.about.downloadEn)}</span>
              <span className="btn-icon-nest">
                <DownloadSimple size={15} weight="regular" />
              </span>
            </a>
            <a href={profile.cvFiles.fr} download className="group btn-secondary">
              <span>{t(uiCopy.about.downloadFr)}</span>
              <span className="btn-icon-nest-subtle">
                <DownloadSimple size={15} weight="regular" />
              </span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={15} weight="regular" />
            </a>
          </div>
        </section>

        {/* Animated Metrics Band */}
        <section className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {aboutKpis.map((kpi, idx) => (
            <AnimatedKpi key={kpi.label} item={kpi} delay={idx * 0.08} />
          ))}
        </section>

        {/* Experience Timeline */}
        <section className="mt-20 md:mt-24">
          <h2 className="display-section text-foreground">{t(uiCopy.about.experienceTitle)}</h2>

          <div className="mt-10 divide-y divide-border border-y border-border">
            {profile.experience.map((exp, idx) => {
              const companyName =
                typeof exp.company === 'string' ? exp.company : t(exp.company)
              return (
                <Reveal key={`${companyName}-${idx}`} delay={idx * 0.04}>
                  <div className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-3 space-y-1">
                      <p className="font-mono text-xs text-accent">{t(exp.period)}</p>
                      <p className="text-xs text-subtle">{t(exp.location)}</p>
                    </div>

                    <div className="md:col-span-9 space-y-4">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-foreground">
                          {t(exp.role)}
                        </h3>
                        <p className="text-[15px] font-medium text-muted mt-0.5">{companyName}</p>
                      </div>

                      <p className="max-w-2xl text-[15px] leading-relaxed text-muted">
                        {t(exp.summary)}
                      </p>

                      {exp.highlights.length > 0 && (
                        <ul className="space-y-2 pt-1 max-w-2xl">
                          {exp.highlights.map((h) => (
                            <li
                              key={h.en}
                              className="flex items-start gap-3 text-[14.5px] leading-relaxed text-foreground/90"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              <span>{t(h)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Skills Matrix */}
        <section className="mt-20 md:mt-24">
          <h2 className="display-section text-foreground">{t(uiCopy.about.skillsTitle)}</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {profile.skillGroups.map((group) => (
              <div
                key={group.title.en}
                className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-border space-y-4"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {t(group.title)}
                </h3>
                <ul className="space-y-2 text-[14px] text-foreground/90">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Awards, Certifications & Education */}
        <section className="mt-20 md:mt-24 border-t border-border pt-16">
          <h2 className="display-section text-foreground">
            {t(uiCopy.about.recognitionTitle)}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Awards */}
            <div className="rounded-[1.5rem] bg-surface p-6 sm:p-7 ring-1 ring-border space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <Trophy size={18} weight="regular" />
                <span className="eyebrow-mono text-accent">{t(uiCopy.about.awardsLabel)}</span>
              </div>
              <ul className="space-y-4">
                {profile.awards.map((award) => (
                  <li key={award.title} className="space-y-0.5">
                    <p className="font-display text-base font-medium text-foreground">
                      {award.title}
                    </p>
                    <p className="text-sm text-muted">{t(award.detail)}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className="rounded-[1.5rem] bg-surface p-6 sm:p-7 ring-1 ring-border space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <Certificate size={18} weight="regular" />
                <span className="eyebrow-mono text-accent">{t(uiCopy.about.certsLabel)}</span>
              </div>
              <ul className="space-y-3">
                {profile.certifications.map((cert) => (
                  <li key={cert.name} className="space-y-0.5">
                    <p className="text-[14px] font-medium text-foreground">{cert.name}</p>
                    <p className="font-mono text-[11px] text-subtle">{cert.date}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education & Languages */}
            <div className="rounded-[1.5rem] bg-surface p-6 sm:p-7 ring-1 ring-border space-y-5">
              <div className="flex items-center gap-2 text-accent">
                <GraduationCap size={18} weight="regular" />
                <span className="eyebrow-mono text-accent">{t(uiCopy.about.educationLabel)}</span>
              </div>
              <div className="space-y-1">
                <p className="font-display text-base font-medium text-foreground">
                  {profile.education.school}
                </p>
                <p className="text-sm text-muted">{t(profile.education.degree)}</p>
              </div>
              <div className="border-t border-border pt-4 space-y-1.5 text-sm text-muted">
                <p>
                  <span className="font-medium text-foreground">Français</span> —{' '}
                  {t({ en: 'Native / Bilingual', fr: 'Langue maternelle / Bilingue' })}
                </p>
                <p>
                  <span className="font-medium text-foreground">English</span> —{' '}
                  {t({ en: 'Full Professional', fr: 'Maîtrise professionnelle complète' })}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Contact Prompt */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[1.75rem] bg-surface p-8 ring-1 ring-border">
            <div>
              <p className="font-display text-2xl font-medium tracking-[-0.02em] text-foreground">
                {t(uiCopy.sections.closingTitle)}
              </p>
              <p className="mt-1 text-sm text-muted">{t(profile.location)}</p>
            </div>
            <Link href="/contact" className="group btn-primary">
              <span>{t(uiCopy.nav.cta)}</span>
              <span className="btn-icon-nest">
                <ArrowUpRight size={15} weight="regular" />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
