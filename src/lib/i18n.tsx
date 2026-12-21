'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

export type Lang = 'en' | 'fr'

export interface LocalizedText {
  en: string
  fr: string
}

interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: (text: LocalizedText) => string
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: (text) => text.en,
})

const STORAGE_KEY = 'zb-lang'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'fr' || stored === 'en') {
      setLangState(stored)
      document.documentElement.lang = stored
    }
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    document.documentElement.lang = next
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  const toggleLang = () => {
    setLang(lang === 'en' ? 'fr' : 'en')
  }

  const t = (text: LocalizedText) => text[lang]

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
