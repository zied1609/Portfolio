'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { cn } from '@/lib/cn'

interface AnimatedCharProps {
  char: string
  range: [number, number]
  progress: MotionValue<number>
}

function AnimatedChar({ char, range, progress }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="relative inline-block">
      <span className="opacity-20" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  )
}

interface AnimatedTextProps {
  text: string
  className?: string
}

export function AnimatedText({ text, className }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  })

  const words = text.split(' ')
  const totalChars = text.length
  let charCursor = 0

  return (
    <p ref={containerRef} className={cn('leading-relaxed', className)} aria-label={text}>
      {words.map((word, wordIdx) => {
        const wordStart = charCursor
        charCursor += word.length + 1
        return (
          <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap mr-[0.28em]">
            {word.split('').map((char, cIdx) => {
              const globalIdx = wordStart + cIdx
              const start = globalIdx / Math.max(totalChars, 1)
              const end = Math.min((globalIdx + 1) / Math.max(totalChars, 1), 1)
              return (
                <AnimatedChar
                  key={`${wordIdx}-${cIdx}`}
                  char={char}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              )
            })}
          </span>
        )
      })}
    </p>
  )
}
