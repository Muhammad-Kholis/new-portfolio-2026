"use client"

import * as React from "react"
import { pickText, type Locale, type LocalizedText } from "@/data/i18n"

interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  expanded: boolean
  toggleExpanded: () => void
  t: (text: LocalizedText) => string
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null)

const LOCALE_STORAGE_KEY = "portfolio-locale"
const LOCALE_EVENT = "portfolio-locale-change"

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(LOCALE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(LOCALE_EVENT, callback)
  }
}

function getLocaleSnapshot(): Locale {
  const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
  return saved === "id" ? "id" : "en"
}

function getLocaleServerSnapshot(): Locale {
  return "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = React.useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  )
  const [expanded, setExpanded] = React.useState(false)

  const setLocale = React.useCallback((next: Locale) => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    window.dispatchEvent(new Event(LOCALE_EVENT))
  }, [])

  const toggleLocale = React.useCallback(() => {
    setLocale(locale === "en" ? "id" : "en")
  }, [locale, setLocale])

  const toggleExpanded = React.useCallback(() => {
    setExpanded((prev) => !prev)
  }, [])

  const t = React.useCallback(
    (text: LocalizedText) => pickText(text, locale),
    [locale]
  )

  const value = React.useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      expanded,
      toggleExpanded,
      t,
    }),
    [locale, setLocale, toggleLocale, expanded, toggleExpanded, t]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
