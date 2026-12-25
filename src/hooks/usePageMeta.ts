import { useEffect } from 'react'

// Public pages (XT-1007): title, description and canonical address on the production domain.
export const SITE_ORIGIN = 'https://xtrix.cz'

function headTag<T extends HTMLElement>(selector: string, create: () => T): T {
  const found = document.head.querySelector<T>(selector)
  if (found) return found
  const tag = create()
  document.head.appendChild(tag)
  return tag
}

export function usePageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  useEffect(() => {
    document.title = title
    headTag('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }))
      .setAttribute('content', description)
    headTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
      .setAttribute('href', `${SITE_ORIGIN}${path}`)
  }, [title, description, path])
}
