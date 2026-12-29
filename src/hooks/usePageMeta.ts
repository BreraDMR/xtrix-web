import { createContext, useContext, useEffect } from 'react'

// Public pages (XT-1007): title, description and canonical address on the production domain.
export const SITE_ORIGIN = 'https://xtrix.cz'

function headTag<T extends HTMLElement>(selector: string, create: () => T): T {
  const found = document.head.querySelector<T>(selector)
  if (found) return found
  const tag = create()
  document.head.appendChild(tag)
  return tag
}

// the other language versions of the page (XT-1216): hreflang -> path, x-default included
export type PageAlternate = { hreflang: string; path: string }
export type PageMeta = { title: string; description: string; path: string; alternates?: PageAlternate[] }

// set only while the page is saved as ready HTML at build time (src/prerender): effects do not run there
export const PageMetaCollector = createContext<((meta: PageMeta) => void) | null>(null)

export function usePageMeta({ title, description, path, alternates }: PageMeta) {
  useContext(PageMetaCollector)?.({ title, description, path, alternates })
  const versions = JSON.stringify(alternates ?? [])
  useEffect(() => {
    document.title = title
    headTag('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }))
      .setAttribute('content', description)
    headTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
      .setAttribute('href', `${SITE_ORIGIN}${path}`)
    const added = (JSON.parse(versions) as PageAlternate[]).map(({ hreflang, path: href }) => {
      const tag = Object.assign(document.createElement('link'), { rel: 'alternate', hreflang, href: `${SITE_ORIGIN}${href}` })
      document.head.appendChild(tag)
      return tag
    })
    // the ready HTML brought its own: the page drawn by the app keeps one set
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(tag => {
      if (!added.includes(tag as HTMLLinkElement)) tag.remove()
    })
    return () => added.forEach(tag => tag.remove())
  }, [title, description, path, versions])
}
