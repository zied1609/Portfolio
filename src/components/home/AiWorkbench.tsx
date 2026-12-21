'use client'

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, Code, ChartLineUp, GitBranch, Sparkle } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { useTheme } from '@/lib/theme'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { cn } from '@/lib/cn'

const stepIcons = [ChartLineUp, Sparkle, GitBranch, CheckCircle]

export function AiWorkbench() {
  const { t, lang } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const [activeIdx, setActiveIdx] = useState(0)

  const steps = profile.workflowSteps
  const activeStep = steps[activeIdx] ?? steps[0]

  const liveTokens =
    theme === 'dark'
      ? [
          { name: '--bg', value: '#09090B', swatch: '#09090B' },
          { name: '--fg', value: '#FAFAFB', swatch: '#FAFAFB' },
          { name: '--accent', value: '#60A5FA', swatch: '#60A5FA' },
          { name: '--surface', value: '#121216', swatch: '#121216' },
        ]
      : [
          { name: '--bg', value: '#FFFFFF', swatch: '#FFFFFF' },
          { name: '--fg', value: '#0B0B0D', swatch: '#0B0B0D' },
          { name: '--accent', value: '#2563EB', swatch: '#2563EB' },
          { name: '--surface', value: '#F5F5F7', swatch: '#F5F5F7' },
        ]

  return (
    <section id="process" className="border-t border-border py-24 md:py-32 scroll-mt-20">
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

        {/* Interactive Split Workbench */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: 4 Selectable Steps */}
          <div className="lg:col-span-6 space-y-3">
            {steps.map((step, idx) => {
              const Icon = stepIcons[idx] ?? Sparkle
              const isActive = idx === activeIdx
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    'w-full text-left rounded-2xl p-5 sm:p-6 transition-all duration-400 ease-clay ring-1',
                    isActive
                      ? 'bg-surface-elevated ring-accent/50 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                      : 'bg-background ring-border hover:bg-surface/60 hover:ring-border-strong'
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                        isActive
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-surface text-muted ring-1 ring-border'
                      )}
                    >
                      <Icon size={17} weight="regular" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                          {step.index} · {t(step.subtitle)}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-foreground">
                        {t(step.title)}
                      </h3>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-3 pt-1"
                        >
                          <p className="text-[14.5px] leading-relaxed text-muted">
                            {t(step.summary)}
                          </p>
                          <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
                            <span className="font-semibold uppercase">
                              {t(uiCopy.sections.deliverableLabel)}:
                            </span>
                            <span>{t(step.deliverable)}</span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Machined Engineering Preview + Live Token Sync */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bezel-outer">
              <div className="bezel-inner">
                {/* Code / Workflow Terminal Header */}
                <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    <span className="ml-2 font-mono text-[11px] text-muted">
                      workflow / step-{activeStep.index}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-accent">
                    prototype-first
                  </span>
                </div>

                {/* Dark Code Slate (Memorisely Design-Engineering Cue) */}
                <div className="bg-[#0B0B0E] px-5 py-6 sm:px-6 text-[#F4F4F5]">
                  <AnimatePresence mode="wait">
                    <motion.pre
                      key={activeStep.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-x-auto font-mono text-[12.5px] leading-[1.75] text-zinc-200"
                    >
                      <code>{activeStep.codePreview}</code>
                    </motion.pre>
                  </AnimatePresence>
                </div>

                {/* Interactive Live Token Inspector (Syncs with Real Site Theme) */}
                <div className="border-t border-border bg-background p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {lang === 'en' ? 'Live Design Tokens' : 'Tokens Design en Direct'}
                      </p>
                      <p className="mt-0.5 text-xs text-subtle">
                        {lang === 'en'
                          ? 'Active theme variables consumed by this portfolio'
                          : 'Variables actives consommées par ce portfolio'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="rounded-full bg-surface px-3 py-1.5 font-mono text-[11px] text-foreground ring-1 ring-border transition-colors hover:ring-accent hover:text-accent"
                    >
                      {theme === 'dark' ? 'mode: dark' : 'mode: light'} ↻
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {liveTokens.map((tok) => (
                      <div
                        key={tok.name}
                        className="rounded-xl bg-surface p-2.5 ring-1 ring-border"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-4 w-4 rounded-md ring-1 ring-black/10 dark:ring-white/15 shrink-0"
                            style={{ backgroundColor: tok.swatch }}
                          />
                          <span className="truncate font-mono text-[10.5px] text-foreground">
                            {tok.name}
                          </span>
                        </div>
                        <p className="mt-1.5 font-mono text-[10.5px] text-muted">
                          {tok.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
