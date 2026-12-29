import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Landing from '../pages/Landing'
import Privacy from '../pages/Privacy'
import { OFFERS_QUERY_KEY } from '../hooks/useOffers'
import { PageMetaCollector, SITE_ORIGIN, type PageMeta } from '../hooks/usePageMeta'
import type { OfferCatalogOut } from '../api/types'

// Public pages saved as ready HTML at build time (XT-1215): bots that do not run JavaScript
// get the words, prices and head tags; the browser then draws the page itself (main.tsx).
export const PRERENDERED: Record<string, () => JSX.Element> = { '/': () => <Landing />, '/privacy': () => <Privacy /> }

export function renderPage(path: string, offers: OfferCatalogOut | null): { html: string; meta: PageMeta | null } {
  const Page = PRERENDERED[path]
  if (!Page) throw new Error(`no ready HTML for ${path}`)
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
  return { html, meta }
}

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// The built index.html with the page inside #root and its own head tags. data-prerendered tells
// public/boot.js which address this HTML is for.
export function fillShell(shell: string, path: string, { html, meta }: { html: string; meta: PageMeta | null }): string {
  let out = shell
    .replace(/<html lang="en">/, `<html lang="en" data-prerendered="${escape(path)}">`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  if (meta) {
    const head = `<title>${escape(meta.title)}</title>\n    <meta name="description" content="${escape(meta.description)}">\n    <link rel="canonical" href="${SITE_ORIGIN}${escape(meta.path)}">`
    out = out.replace(/<title>[^<]*<\/title>/, () => head)
  }
  if (!out.includes('data-prerendered') || !out.includes(`<div id="root">${html}`)) throw new Error('index.html has no <html lang="en"> or empty #root to fill')
  return out
}
