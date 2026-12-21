'use client'

import React from 'react'
import { CheckCircle, Code, ChartLineUp, GitBranch, Sparkle } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { Reveal } from '@/components/ui/Reveal'

const stepIcons = [ChartLineUp, Sparkle, GitBranch, CheckCircle]

export function AiWorkbench() {
  const { t } = useI18n()
  const steps = profile.workflowSteps

  return (
    <section id="process" className="border-t border-border py-20 md:py-28 scroll-mt-20">
      <div className="container-editorial">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            <Code size={14} weight="regular" />
            <span>{t(uiCopy.sections.processEyebrow)}</span>
          </div>
          <h2 className="display-section text-foreground">
            {t(uiCopy.sections.processTitle)}
          </h2>
          <p className="max-w-2xl text-[16px] leading-relaxed text-muted">
            {t(uiCopy.sections.processIntro)}
          </p>
        </div>

        {/* Clean 2x2 Process Grid (Code/Token Terminal Removed) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {steps.map((step, idx) => {
            const Icon = stepIcons[idx] ?? Sparkle
            return (
              <Reveal key={step.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl bg-surface-elevated p-6 sm:p-7 ring-1 ring-border transition-[border-color,box-shadow] duration-200 hover:ring-border-strong">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <Icon size={18} weight="regular" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                        {step.index}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-foreground">
                        {t(step.title)}
                      </h3>
                      <p className="text-[14.5px] leading-relaxed text-muted">
                        {t(step.summary)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/80 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
                      <span className="font-semibold uppercase">
                        {t(uiCopy.sections.deliverableLabel)}:
                      </span>
                      <span>{t(step.deliverable)}</span>
                    </span>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
