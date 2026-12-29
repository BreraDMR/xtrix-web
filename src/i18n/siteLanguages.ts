import { createContext } from 'react'
import type { Locale } from '../store/localeStore'

// XT-1216: each language of the public site has its own address. / is Czech whatever the browser says.
// A new language (pl, de after a native read) is one more line here, a rewrite in vercel.json and a line in sitemap.xml.
export const SITE_LANGUAGES: { locale: Locale; path: string; label: string }[] = [
  { locale: 'cs', path: '/', label: 'CZ' },
  { locale: 'en', path: '/en', label: 'EN' },
  { locale: 'ru', path: '/ru', label: 'RU' },
]

export const SITE_DEFAULT_PATH = '/'

export function siteLanguageAt(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return SITE_LANGUAGES.find(language => language.path === path)
}

// The language of the page itself, set by its address; null in the app, where the saved choice rules
export const PageLocaleContext = createContext<Locale | null>(null)

// hreflang of every version, the page itself included, and x-default: what a search engine needs on each of them
export const SITE_ALTERNATES = [
  ...SITE_LANGUAGES.map(({ locale, path }) => ({ hreflang: locale, path })),
  { hreflang: 'x-default', path: SITE_DEFAULT_PATH },
]
