import { create } from 'zustand'

export type Locale = 'en' | 'ru' | 'cs'

const getInitialLocale = (): Locale => {
  if (typeof window === 'undefined') return 'en'
  
  const saved = localStorage.getItem('app_locale')
  if (saved === 'cz') {
    // Czech was saved as "cz" before the switch to the ISO code
    localStorage.setItem('app_locale', 'cs')
    return 'cs'
  }
  if (saved && (saved === 'en' || saved === 'ru' || saved === 'cs')) {
    return saved as Locale
  }
  
  const browserLang = navigator.language.split('-')[0].toLowerCase()
  if (browserLang === 'ru') return 'ru'
  if (browserLang === 'cs') return 'cs'
  
  return 'en'
}

interface LocaleState {
  locale: Locale
  setLocale: (locale: Locale) => void
  getInitialLocale: () => Locale
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: getInitialLocale(),
  setLocale: (locale: Locale) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('app_locale', locale)
      document.documentElement.lang = locale
    }
    set({ locale })
  },
  getInitialLocale,
}))

