import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import Privacy from '../pages/Privacy'
import { fillShell, renderPage } from '../prerender/render'
import { useLocaleStore } from '../store/localeStore'

// XT-1235: the privacy notice is written in Russian only (translations come with XT-1014), so the page says
// it is Russian - in the ready HTML and while the app shows it - instead of English or the cabinet language.
const SHELL = '<!doctype html><html lang="en"><head><title>Xtrix</title><script src="/boot.js"></script></head><body><div id="root"></div></body></html>'

afterEach(() => {
  useLocaleStore.setState({ locale: 'en' })
  document.documentElement.lang = 'en'
})

describe('/privacy language', () => {
  it('the ready HTML is marked Russian, and so are its share tags', () => {
    const html = fillShell(SHELL, '/privacy', renderPage('/privacy', null))
    expect(html).toContain('<html lang="ru" data-prerendered="/privacy">')
    expect(html).toContain('<meta property="og:locale" content="ru_RU">')
  })

  it('the app marks the page Russian while it is open and gives the cabinet language back after', () => {
    useLocaleStore.setState({ locale: 'cs' })
    document.documentElement.lang = 'cs'
    const view = render(<MemoryRouter><Privacy /></MemoryRouter>)
    expect(document.documentElement.lang).toBe('ru')
    view.unmount()
    expect(document.documentElement.lang).toBe('cs')
  })
})
