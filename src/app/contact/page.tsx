'use client'

import React, { useState } from 'react'
import { ArrowUpRight, CheckCircle, DownloadSimple, Envelope, MapPin, Phone } from '@phosphor-icons/react'
import { useI18n } from '@/lib/i18n'
import { profile } from '@/data/profile'
import { uiCopy } from '@/data/copy'
import { cn } from '@/lib/cn'

const scopes = [
  { id: 'role', label: { en: 'Full-Time Role', fr: 'Poste Permanent' } },
  { id: 'web-saas', label: { en: 'Web / SaaS', fr: 'Web / SaaS' } },
  { id: 'mobile', label: { en: 'Mobile App', fr: 'App Mobile' } },
  { id: 'system-ai', label: { en: 'Design System / AI', fr: 'Design System / IA' } },
  { id: 'branding', label: { en: 'Branding', fr: 'Branding' } },
]

export default function ContactPage() {
  const { lang, t } = useI18n()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [scope, setScope] = useState('role')
  const [message, setMessage] = useState('')
  const [botcheck, setBotcheck] = useState('')
  const [errorDetail, setErrorDetail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (botcheck) return
    if (!name.trim() || !email.trim() || !message.trim()) return
    setStatus('submitting')
    setErrorDetail('')

    const selectedScope = scopes.find((s) => s.id === scope)
    const scopeLabel = selectedScope ? selectedScope.label.en : scope
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ''

    try {
      const formData = new FormData()
      formData.append('access_key', accessKey)
      formData.append('subject', `[Portfolio] ${scopeLabel} — ${name.trim()}`)
      formData.append('from_name', 'Zied Belghith Portfolio')
      formData.append('name', name.trim())
      formData.append('email', email.trim())
      formData.append('replyto', email.trim())
      formData.append('scope', scopeLabel)
      formData.append('language', lang.toUpperCase())
      formData.append('message', message.trim())

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || 'Submission failed')
      }
      setStatus('sent')
    } catch (err) {
      setErrorDetail(err instanceof Error ? err.message : '')
      setStatus('error')
    }
  }

  return (
    <div className="pt-14 pb-24 md:pt-20 md:pb-32">
      <div className="container-editorial">
        <div className="max-w-3xl space-y-5">
          <p className="eyebrow-mono text-accent">{t(uiCopy.contact.eyebrow)}</p>
          <h1 className="display-page text-foreground">{t(uiCopy.contact.title)}</h1>
          <p className="max-w-[58ch] text-[17px] leading-relaxed text-muted">
            {t(uiCopy.contact.subtitle)}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-[1.5rem] bg-surface p-7 ring-1 ring-border space-y-6">
              <p className="eyebrow-mono">{t(uiCopy.contact.directTitle)}</p>

              <div className="space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3.5 text-[15px] font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background ring-1 ring-border group-hover:ring-accent group-hover:text-accent transition-colors">
                    <Envelope size={17} weight="regular" />
                  </span>
                  <span>{profile.email}</span>
                </a>

                <a
                  href={profile.phoneHref}
                  className="group flex items-center gap-3.5 text-[15px] text-muted transition-colors hover:text-foreground"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background ring-1 ring-border">
                    <Phone size={17} weight="regular" />
                  </span>
                  <span>{profile.phone}</span>
                </a>

                <div className="flex items-center gap-3.5 text-[15px] text-muted">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background ring-1 ring-border">
                    <MapPin size={17} weight="regular" />
                  </span>
                  <span>{t(profile.location)}</span>
                </div>
              </div>

              <div className="border-t border-border pt-5 flex flex-wrap gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-xs font-medium text-foreground ring-1 ring-border transition-colors hover:ring-accent hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} weight="regular" />
                </a>
                <a
                  href={profile.cvFiles[lang]}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-xs font-medium text-foreground ring-1 ring-border transition-colors hover:ring-accent hover:text-accent"
                >
                  <DownloadSimple size={13} weight="regular" />
                  <span>{lang === 'en' ? 'CV (EN PDF)' : 'CV (FR PDF)'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Editorial Contact Form */}
          <div className="lg:col-span-7">
            <div className="bezel-outer">
              <div className="bezel-inner p-6 sm:p-9">
                {status === 'sent' ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <CheckCircle size={26} weight="regular" />
                    </div>
                    <h2 className="font-display text-2xl font-medium text-foreground">
                      {t(uiCopy.contact.successTitle)}
                    </h2>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-muted">
                      {t(uiCopy.contact.successBody)}
                    </p>
                    <div className="pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setName('')
                          setEmail('')
                          setMessage('')
                          setStatus('idle')
                        }}
                        className="btn-secondary"
                      >
                        <span className="pr-4">{t(uiCopy.contact.sendAnother)}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Invisible anti-spam honeypot */}
                    <input
                      type="text"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      value={botcheck}
                      onChange={(e) => setBotcheck(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="contact-name" className="eyebrow-mono block">
                          {t(uiCopy.contact.formName)}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t(uiCopy.contact.formNamePlaceholder)}
                          className="w-full rounded-xl bg-surface px-4 py-3 text-[15px] text-foreground placeholder:text-subtle ring-1 ring-border transition-all focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="contact-email" className="eyebrow-mono block">
                          {t(uiCopy.contact.formEmail)}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t(uiCopy.contact.formEmailPlaceholder)}
                          className="w-full rounded-xl bg-surface px-4 py-3 text-[15px] text-foreground placeholder:text-subtle ring-1 ring-border transition-all focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <span className="eyebrow-mono block">{t(uiCopy.contact.formScope)}</span>
                      <div className="flex flex-wrap gap-2">
                        {scopes.map((item) => {
                          const active = scope === item.id
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setScope(item.id)}
                              className={cn(
                                'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                                active
                                  ? 'bg-accent text-accent-foreground'
                                  : 'bg-surface text-muted ring-1 ring-border hover:text-foreground'
                              )}
                            >
                              {t(item.label)}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-message" className="eyebrow-mono block">
                        {t(uiCopy.contact.formMessage)}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t(uiCopy.contact.formMessagePlaceholder)}
                        className="w-full resize-none rounded-xl bg-surface px-4 py-3 text-[15px] text-foreground placeholder:text-subtle ring-1 ring-border transition-all focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>

                    {status === 'error' && (
                      <div className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400 space-y-1">
                        <p>
                          {lang === 'en'
                            ? 'Could not send directly. You can email zied.belghith@gmail.com directly:'
                            : 'Envoi direct impossible. Vous pouvez écrire directement à zied.belghith@gmail.com :'}
                        </p>
                        <a
                          href={`mailto:${profile.email}?subject=${encodeURIComponent(`[Portfolio] ${scope} — ${name}`)}&body=${encodeURIComponent(message)}`}
                          className="inline-block font-medium underline underline-offset-4"
                        >
                          {profile.email}
                        </a>
                        {errorDetail && (
                          <p className="text-xs opacity-75">{errorDetail}</p>
                        )}
                      </div>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="group btn-primary disabled:opacity-60"
                      >
                        <span>
                          {status === 'submitting'
                            ? t(uiCopy.contact.sending)
                            : t(uiCopy.contact.submit)}
                        </span>
                        <span className="btn-icon-nest">
                          <ArrowUpRight size={15} weight="regular" />
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
