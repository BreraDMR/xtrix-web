import { create } from 'zustand'
import { isLocaleLoaded, loadLocale } from '../i18n/runtime'

export type Locale = 'en' | 'ru' | 'cs' | 'pl' | 'de'

const getInitialLocale = (): Locale => {
  if (typeof window === 'undefined') return 'en'
  
  const saved = localStorage.getItem('app_locale')
  if (saved === 'cz') {
    // Czech was saved as "cz" before the switch to the ISO code
    localStorage.setItem('app_locale', 'cs')
    return 'cs'
  }
  if (saved && ['en', 'ru', 'cs', 'pl', 'de'].includes(saved)) {
    return saved as Locale
  }
  
  const browserLang = navigator.language.split('-')[0].toLowerCase()
  if (browserLang === 'ru') return 'ru'
  if (browserLang === 'cs') return 'cs'
  if (browserLang === 'pl') return 'pl'
  if (browserLang === 'de') return 'de'
  
  return 'en'
}

interface LocaleState {
  locale: Locale
  setLocale: (locale: Locale) => void
  getInitialLocale: () => Locale
}

const initialLocale = getInitialLocale()
// index.html ships lang="en"; the saved choice must reach the page on load, not only on a switch
if (typeof window !== 'undefined') document.documentElement.lang = initialLocale

// the last language asked for: a slow load of an earlier choice must not win over it
let wanted: Locale = initialLocale

const remember = (locale: Locale) => {
  if (typeof window !== 'undefined') localStorage.setItem('app_locale', locale)
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  locale: initialLocale,
  setLocale: (locale: Locale) => {
    wanted = locale
    // kept before the words arrive: a page opened right after the click must already be in this language
    remember(locale)
    const apply = () => {
      if (wanted !== locale) return
      if (typeof window !== 'undefined') document.documentElement.lang = locale
      set({ locale })
    }
    // the words come first, so the screen never shows a half-translated page
    if (isLocaleLoaded(locale)) apply()
    else loadLocale(locale).then(apply, () => {
      // offline: stay in the current language
      if (wanted !== locale) return
      wanted = get().locale
      remember(wanted)
    })
  },
  getInitialLocale,
}))

