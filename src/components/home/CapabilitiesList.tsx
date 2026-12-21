'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { Reveal } from '@/components/ui/Reveal'

export function CapabilitiesList() {
  const { t } = useI18n()

  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow-mono">{t(uiCopy.sections.capabilitiesEyebrow)}</p>
            <h2 className="display-section text-foreground">
              {t(uiCopy.sections.capabilitiesTitle)}
            </h2>
          </div>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {profile.capabilities.map((cap, idx) => (
            <Reveal key={cap.number} delay={idx * 0.04}>
              <Link
                href={`/work?discipline=${encodeURIComponent(cap.disciplineKey)}`}
                className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-300 md:grid-cols-12 md:items-start md:gap-8 hover:bg-surface/40 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-2xl"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-xs text-subtle group-hover:text-accent transition-colors">
                    {cap.number}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.025em] text-foreground transition-colors group-hover:text-accent">
                    {t(cap.title)}
                  </h3>
                </div>

                <div className="md:col-span-5 space-y-3">
                  <p className="text-[14.5px] leading-relaxed text-muted">
                    {t(cap.description)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-surface px-2.5 py-1 font-mono text-[10.5px] text-muted ring-1 ring-border/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors group-hover:text-accent">
                    <span>{t(uiCopy.sections.exploreDiscipline)}</span>
                    <ArrowUpRight
                      size={15}
                      weight="regular"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
