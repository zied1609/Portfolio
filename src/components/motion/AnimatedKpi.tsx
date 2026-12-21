'use client'

import React, { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { cn } from '@/lib/cn'

export interface KpiItem {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: string
  detail?: string
  barPercent?: number
}

interface AnimatedKpiProps {
  item: KpiItem
  delay?: number
  variant?: 'default' | 'dark' | 'compact'
  className?: string
}

export function AnimatedKpi({
  item,
  delay = 0,
  variant = 'default',
  className,
}: AnimatedKpiProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplayValue(item.value)
      return
    }

    const controls = animate(0, item.value, {
      duration: 1.25,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    })

    return () => controls.stop()
  }, [isInView, item.value, delay])

  const formatted =
    item.decimals && item.decimals > 0
      ? displayValue.toFixed(item.decimals)
      : Math.round(displayValue).toLocaleString('en-US')

  const isDark = variant === 'dark'
  const isCompact = variant === 'compact'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative flex flex-col justify-between rounded-2xl p-5 sm:p-6 ring-1',
        isDark
          ? 'bg-white/[0.03] ring-white/10 text-white'
          : 'bg-background ring-border text-foreground',
        isCompact && 'p-4 sm:p-5',
        className
      )}
    >
      <div className="space-y-2">
        <p
          className={cn(
            'font-display font-semibold tracking-[-0.04em] leading-none [font-variant-numeric:tabular-nums]',
            isCompact
              ? 'text-2xl sm:text-3xl'
              : 'text-[clamp(2.25rem,4vw,3.5rem)]',
            isDark ? 'text-white' : 'text-foreground'
          )}
        >
          {item.prefix}
          {formatted}
          <span className={isDark ? 'text-[#60A5FA]' : 'text-accent'}>
            {item.suffix}
          </span>
        </p>

        <p
          className={cn(
            'text-[13.5px] sm:text-[14.5px] font-medium leading-snug',
            isDark ? 'text-zinc-200' : 'text-foreground'
          )}
        >
          {item.label}
        </p>

        {item.detail && (
          <p
            className={cn(
              'text-[12px] leading-snug',
              isDark ? 'text-zinc-400' : 'text-muted'
            )}
          >
            {item.detail}
          </p>
        )}
      </div>

      {/* Animated Accent Progress Hairline */}
      <div
        className={cn(
          'mt-4 h-[2px] w-full overflow-hidden rounded-full',
          isDark ? 'bg-white/10' : 'bg-border'
        )}
        aria-hidden="true"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: (item.barPercent ?? 82) / 100 } : { scaleX: 0 }}
          transition={{ duration: 1.1, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center' }}
          className={cn('h-full w-full', isDark ? 'bg-[#60A5FA]' : 'bg-accent')}
        />
      </div>
    </motion.div>
  )
}
