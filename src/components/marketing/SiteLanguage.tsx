import { useEffect, useState, type ReactNode } from 'react'
import { isLocaleLoaded, loadLocale } from '../../i18n/runtime'
import { PageLocaleContext } from '../../i18n/siteLanguages'
import { useLocaleStore, type Locale } from '../../store/localeStore'

// A page of the public site in the language of its address (XT-1216). The saved choice of the app is left
// as it is: opening / does not turn the cabinet Czech. The words come first, so no half-translated screen.
export default function SiteLanguage({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [ready, setReady] = useState(() => isLocaleLoaded(locale))
  useEffect(() => {
    // offline: English, the fallback in the bundle
    if (!ready) loadLocale(locale).catch(() => undefined).finally(() => setReady(true))
  }, [locale, ready])
  useEffect(() => {
    document.documentElement.lang = locale
    return () => { document.documentElement.lang = useLocaleStore.getState().locale }
  }, [locale])
  if (!ready) return null
  return <PageLocaleContext.Provider value={locale}>{children}</PageLocaleContext.Provider>
}
