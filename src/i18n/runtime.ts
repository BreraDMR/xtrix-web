import en from 'virtual:i18n/en'
import type { Locale } from '../store/localeStore'
import type { TranslationKey } from './translations'

// Words of one language at a time (W12): English is always here as the fallback, the others load on demand.
// src/i18n/translations.ts is still where words are written; plugins/i18nLocales.ts cuts it per language.
const words: Partial<Record<Locale, Record<string, string>>> = { en }
const loading: Partial<Record<Locale, Promise<void>>> = {}

const loaders: Record<Exclude<Locale, 'en'>, () => Promise<{ default: Record<string, string> }>> = {
  ru: () => import('virtual:i18n/ru'),
  cs: () => import('virtual:i18n/cs'),
  pl: () => import('virtual:i18n/pl'),
  de: () => import('virtual:i18n/de'),
}

export function isLocaleLoaded(locale: Locale): boolean {
  return words[locale] !== undefined
}

export function loadLocale(locale: Locale): Promise<void> {
  if (locale === 'en' || words[locale]) return Promise.resolve()
  loading[locale] ??= loaders[locale]()
    .then((module) => { words[locale] = module.default })
    .finally(() => { delete loading[locale] })
  return loading[locale]!
}

export function translate(key: TranslationKey, locale: Locale): string | undefined {
  return words[locale]?.[key] || words.en?.[key] || undefined
}
