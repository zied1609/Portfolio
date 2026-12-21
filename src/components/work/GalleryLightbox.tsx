'use client'

import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CaretLeft, CaretRight, MagnifyingGlassPlus, X } from '@phosphor-icons/react'

interface GalleryLightboxProps {
  images: string[]
  title: string
}

export function GalleryLightbox({ images, title }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % images.length))
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + images.length) % images.length
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, images.length])

  if (images.length === 0) return null

  return (
    <>
      <div className="space-y-8">
        {images.map((img, i) => (
          <button
            key={img}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-surface ring-1 ring-border text-left transition-[box-shadow,border-color] duration-200 hover:ring-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={`Zoom ${title} visual ${i + 1}`}
          >
            <img
              src={img}
              alt={`${title} — board ${i + 1}`}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
            <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
              <MagnifyingGlassPlus size={14} weight="regular" />
              <span>
                {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Fullscreen Scrollable Lightbox for High-Res & Tall Behance Boards */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} gallery viewer`}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-medium">{title}</span>
                <span className="text-zinc-400">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(images.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex - 1 + images.length) % images.length)
                      }
                      aria-label="Previous image"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <CaretLeft size={16} weight="regular" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                      aria-label="Next image"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <CaretRight size={16} weight="regular" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X size={16} weight="regular" />
                </button>
              </div>
            </div>

            {/* Scrollable High-Res Canvas */}
            <div
              className="flex-1 overflow-y-auto px-4 py-6 sm:px-8"
              onClick={() => setActiveIndex(null)}
            >
              <motion.div
                key={images[activeIndex]}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="mx-auto max-w-[1440px]"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={images[activeIndex]}
                  alt={`${title} — full board ${activeIndex + 1}`}
                  className="w-full h-auto rounded-2xl ring-1 ring-white/10"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
