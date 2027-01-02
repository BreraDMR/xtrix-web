import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Landing from '../pages/Landing'
import Privacy from '../pages/Privacy'
import IndustryPage from '../pages/IndustryPage'
import { INDUSTRY_LOCALE, INDUSTRY_PAGES, industryAt } from '../marketing/industryPages'
import SiteLanguage from '../components/marketing/SiteLanguage'
import { SITE_LANGUAGES, siteLanguageAt } from '../i18n/siteLanguages'
import { isLocaleLoaded, loadLocale } from '../i18n/runtime'
import { OFFERS_QUERY_KEY } from '../hooks/useOffers'
import { PageMetaCollector, SITE_ORIGIN, type PageMeta } from '../hooks/usePageMeta'
import type { OfferCatalogOut } from '../api/types'
import { jsonLdScript, structuredData } from './structuredData'

// Public pages saved as ready HTML at build time (XT-1215): bots that do not run JavaScript
// get the words, prices and head tags; the browser then draws the page itself (main.tsx).
// The home page once per language of the site, each at its own address (XT-1216); a Czech page per field (XT-1221).
export const PRERENDERED: Record<string, () => JSX.Element> = {
  ...Object.fromEntries(SITE_LANGUAGES.map(({ locale, path }) => [path, () => <SiteLanguage locale={locale}><Landing /></SiteLanguage>])),
  ...Object.fromEntries(INDUSTRY_PAGES.map(industry => [industry.path, () => <SiteLanguage locale={INDUSTRY_LOCALE}><IndustryPage industry={industry} /></SiteLanguage>])),
  '/privacy': () => <Privacy />,
}

// the words of every site language, before renderPage: effects do not run on the server, nothing loads there
export async function loadSiteWords() {
  await Promise.all(SITE_LANGUAGES.map(({ locale }) => loadLocale(locale)))
}

export type RenderedPage = { html: string; meta: PageMeta | null; structured?: unknown }

export function renderPage(path: string, offers: OfferCatalogOut | null): RenderedPage {
  const Page = PRERENDERED[path]
  if (!Page) throw new Error(`no ready HTML for ${path}`)
  const locale = siteLanguageAt(path)?.locale ?? (industryAt(path) ? INDUSTRY_LOCALE : undefined)
  if (locale && !isLocaleLoaded(locale)) throw new Error(`the ${locale} words are not loaded: call loadSiteWords() first`)
  // prices come in already; without them the section says it is loading (effects, and so fetching,
  // never run in renderToString) - not "no plans", which would be wrong
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: Infinity } } })
  if (offers) client.setQueryData([...OFFERS_QUERY_KEY, 'all'], offers)
  let meta: PageMeta | null = null
  const html = renderToString(
    <PageMetaCollector.Provider value={(found) => { meta = found }}>
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={[path]}><Page /></MemoryRouter>
      </QueryClientProvider>
    </PageMetaCollector.Provider>,
  )
  // schema.org data on the versions of the home page (XT-1218)
  const home = siteLanguageAt(path)
  return { html, meta, ...(home ? { structured: structuredData(home.locale, home.path, offers) } : {}) }
}

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// The built index.html with the page inside #root, its language and its own head tags. data-prerendered
// tells public/boot.js which address this HTML is for.
export function fillShell(shell: string, path: string, { html, meta, structured }: RenderedPage): string {
  const lang = siteLanguageAt(path)?.locale ?? (industryAt(path) ? INDUSTRY_LOCALE : 'en')
  let out = shell
    .replace(/<html lang="en">/, `<html lang="${lang}" data-prerendered="${escape(path)}">`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  if (meta) {
    const alternates = (meta.alternates ?? []).map(({ hreflang, path: href }) =>
      `\n    <link rel="alternate" hreflang="${escape(hreflang)}" href="${SITE_ORIGIN}${escape(href)}">`).join('')
    const head = `<title>${escape(meta.title)}</title>\n    <meta name="description" content="${escape(meta.description)}">\n    <link rel="canonical" href="${SITE_ORIGIN}${escape(meta.path)}">${alternates}`
    out = out.replace(/<title>[^<]*<\/title>/, () => head)
  }
  if (structured) out = out.replace('</head>', () => `  ${jsonLdScript(structured)}\n  </head>`)
  if (!out.includes('data-prerendered') || !out.includes(`<div id="root">${html}`)) throw new Error('index.html has no <html lang="en"> or empty #root to fill')
  return out
}
