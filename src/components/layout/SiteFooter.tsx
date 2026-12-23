'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, DownloadSimple } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { disciplineMeta } from '@/data/projects'
import { assetPath } from '@/lib/assetPath'

export function SiteFooter() {
  const { lang, t } = useI18n()

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="ZX — Zied Belghith (Zied Experience)"
              title="ZX — Zied Belghith (Zied Experience)"
              className="inline-flex items-center gap-3 transition-opacity duration-200 hover:opacity-80"
            >
              <img
                src={assetPath('/images/brand/zx-logo-black.png')}
                alt="ZX — Zied Experience"
                className="block h-7 w-auto dark:hidden"
              />
              <img
                src={assetPath('/images/brand/zx-logo-white.png')}
                alt="ZX — Zied Experience"
                className="hidden h-7 w-auto dark:block"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {t(uiCopy.footer.tagline)}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={profile.cvFiles[lang]}
                download
                className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-xs font-medium text-foreground ring-1 ring-border transition-colors hover:ring-border-strong hover:text-accent"
              >
                <DownloadSimple size={14} weight="regular" />
                <span>
                  {lang === 'en' ? 'CV (English PDF)' : 'CV (Français PDF)'}
                </span>
              </a>
              <a
                href={profile.cvFiles[lang === 'en' ? 'fr' : 'en']}
                download
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
              >
                <span>{lang === 'en' ? 'Version FR' : 'English PDF'}</span>
                <ArrowUpRight size={13} weight="light" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="eyebrow-mono">{t(uiCopy.footer.navigation)}</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/work', label: uiCopy.nav.work },
                { href: '/#process', label: uiCopy.nav.process },
                { href: '/about', label: uiCopy.nav.about },
                { href: '/contact', label: uiCopy.nav.contact },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disciplines */}
          <div className="md:col-span-2 space-y-3">
            <p className="eyebrow-mono">{t(uiCopy.footer.disciplines)}</p>
            <ul className="space-y-2.5 text-sm">
              {disciplineMeta
                .filter((d) => d.key !== 'All')
                .map((d) => (
                  <li key={d.key}>
                    <Link
                      href={`/work?discipline=${encodeURIComponent(d.key)}`}
                      className="text-muted transition-colors hover:text-foreground"
                    >
                      {t(d.label)}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-3">
            <p className="eyebrow-mono">{t(uiCopy.footer.connect)}</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-foreground transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} weight="light" />
                </a>
              </li>
              <li>
                <a
                  href={profile.portfolioLegacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                >
                  <span>Adobe Portfolio Archive</span>
                  <ArrowUpRight size={14} weight="light" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}. {t(uiCopy.footer.rights)}
          </p>
          <p className="font-mono text-[11px]">{t(profile.location)}</p>
        </div>
      </div>
    </footer>
  )
}
