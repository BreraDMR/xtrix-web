import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App.tsx'
import Drawn from './prerender/Drawn'
// Inter ships with the app; no request to Google Fonts on any page
import '@fontsource-variable/inter/opsz.css'
import './index.css'
import './ui/theme.css'
import { applyTheme, savedTheme } from './utils/theme'
import { bindSessionCache } from './api/sessionCache'
import { bindVisitorCache } from './api/visitorClient'
import { loadLocale } from './i18n/runtime'
import { useLocaleStore } from './store/localeStore'
import { siteLanguageAt } from './i18n/siteLanguages'
import { INDUSTRY_LOCALE, industryAt } from './marketing/industryPages'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

bindSessionCache(queryClient)
bindVisitorCache(queryClient)

applyTheme(savedTheme())

// a public page may come with its ready HTML inside #root: the app draws over it, no hydration
const render = () => ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <Drawn />
    </QueryClientProvider>
  </React.StrictMode>,
)

// the chosen language's words before the first screen, and the language of a site address (XT-1216);
// if they can't load, English is in the bundle
// and of a page for one field (XT-1221)
const site = siteLanguageAt(location.pathname)?.locale ?? (industryAt(location.pathname) ? INDUSTRY_LOCALE : undefined)
Promise.all([useLocaleStore.getState().locale, ...(site ? [site] : [])].map(locale => loadLocale(locale).catch(() => undefined)))
  .finally(render)


