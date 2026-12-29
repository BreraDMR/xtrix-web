// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import * as prerender from '../prerender/render'
import { loadLocale, translate } from '../i18n/runtime'
import type { TranslationKey } from '../i18n/translations'

// XT-1216: every language of the site has its own address and ready HTML - / Czech, /en English, /ru Russian -
// and the versions point at each other with hreflang. The address wins over the browser's language.
const root = resolve(__dirname, '..', '..')
const SHELL = '<!doctype html><html lang="en"><head><title>Xtrix</title><script src="/boot.js"></script></head><body><div id="root"></div></body></html>'
const PAGES = [['/', 'cs'], ['/en', 'en'], ['/ru', 'ru']] as const
const URL_OF = { cs: 'https://xtrix.cz/', en: 'https://xtrix.cz/en', ru: 'https://xtrix.cz/ru' } as const
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ')
const word = (key: TranslationKey, locale: 'cs' | 'en' | 'ru') => translate(key, locale)!
const page = (path: string) => prerender.fillShell(SHELL, path, prerender.renderPage(path, null))

beforeAll(async () => {
  await Promise.all([loadLocale('cs'), loadLocale('ru')])
})

describe('one address per language', () => {
  it.each(PAGES)('%s is saved as ready HTML in its own language', (path, locale) => {
    expect(Object.keys(prerender.PRERENDERED)).toContain(path)
    const html = page(path)
    expect(html).toContain(`<html lang="${locale}" data-prerendered="${path}">`)
    const body = text(html)
    expect(body).toContain(word('landing.hero.title', locale))
    expect(body).toContain(word('landing.faq.q1', locale))
    expect(html).toContain(`<link rel="canonical" href="${URL_OF[locale]}">`)
  })

  it('the three versions differ: / is not English any more', () => {
    expect(word('landing.hero.title', 'cs')).not.toBe(word('landing.hero.title', 'en'))
    expect(text(page('/'))).not.toContain(word('landing.hero.title', 'en'))
  })
})

describe('hreflang', () => {
  it.each(PAGES)('%s points at every version, itself included, and x-default at /', (path) => {
    const html = page(path)
    for (const [, locale] of PAGES) {
      expect(html).toContain(`<link rel="alternate" hreflang="${locale}" href="${URL_OF[locale]}">`)
    }
    expect(html).toContain('<link rel="alternate" hreflang="x-default" href="https://xtrix.cz/">')
  })

  it('every link is returned: if A points at B, B points at A', () => {
    const links = (html: string) => [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m => [m[1], m[2]])
    for (const [pathA, localeA] of PAGES) {
      for (const [hreflang, href] of links(page(pathA))) {
        if (hreflang === 'x-default') continue
        const pathB = PAGES.find(([, locale]) => locale === hreflang)![0]
        expect(href).toBe(URL_OF[hreflang as keyof typeof URL_OF])
        expect(links(page(pathB))).toContainEqual([localeA, URL_OF[localeA]])
      }
    }
  })

  it('pl and de are not opened yet', () => {
    expect(page('/')).not.toMatch(/hreflang="(pl|de)"/)
  })
})

describe('the language switcher of the site is plain links', () => {
  it.each(PAGES)('%s links to the other versions with a plain href, without pl and de', (path) => {
    const html = prerender.renderPage(path, null).html
    expect(html).toContain('href="/en"')
    expect(html).toContain('href="/ru"')
    expect(html).toMatch(/href="\/"[^>]*>CZ</)
    expect(html).not.toMatch(/>PL</)
    expect(html).not.toMatch(/>DE</)
  })
})

describe('Vercel and sitemap', () => {
  const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')) as {
    rewrites: { source: string; destination: string }[]
    headers: { source: string; has?: unknown; missing?: unknown; headers: { key: string; value: string }[] }[]
  }
  const destination = (path: string) => vercel.rewrites.find(rule => new RegExp(`^${rule.source}$`).test(path))?.destination
  // the rule that closes every address except the public ones on the open domain
  const closing = vercel.headers.find(rule => !rule.has && !rule.missing && rule.headers.some(h => h.key === 'X-Robots-Tag'))!

  it.each([['/en', '/en.html'], ['/ru', '/ru.html']])('%s gets its own ready HTML', (path, file) => {
    expect(destination(path)).toBe(file)
  })

  it.each(['/', '/en', '/ru', '/privacy'])('%s is left out of the noindex rule', (path) => {
    expect(new RegExp(`^${closing.source}$`).test(path)).toBe(false)
  })

  it('/app is still closed', () => {
    expect(new RegExp(`^${closing.source}$`).test('/app')).toBe(true)
  })

  it('sitemap.xml lists the three versions with their alternates', () => {
    const sitemap = readFileSync(resolve(root, 'public/sitemap.xml'), 'utf8')
    for (const url of Object.values(URL_OF)) expect(sitemap).toContain(`<loc>${url}</loc>`)
    for (const [locale, url] of Object.entries(URL_OF)) {
      expect(sitemap).toContain(`<xhtml:link rel="alternate" hreflang="${locale}" href="${url}"/>`)
    }
  })
})

describe('the address wins over the browser language', () => {
  const source = readFileSync(resolve(root, 'public/boot.js'), 'utf8')
  const run = (prerendered: string, path: string, stored: Record<string, string>, language: string) => {
    const classes = new Set<string>()
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    new Function('document', 'localStorage', 'navigator', 'location', 'matchMedia', source)(
      { documentElement: { classList: { add: (name: string) => classes.add(name) }, getAttribute: () => prerendered } },
      { getItem: (key: string) => stored[key] ?? null }, { language }, { pathname: path }, () => ({ matches: false }),
    )
    return classes
  }

  it.each([['/', 'en-US', {}], ['/ru', 'cs-CZ', {}], ['/en', 'ru-RU', { app_locale: 'ru' }]] as const)(
    'a guest on %s with browser %s sees the ready page at once', (path, language, stored) => {
      expect(run(path, path, stored, language).has('pr-wait')).toBe(false)
    })
})

describe('the home page counts the languages of the interface', () => {
  it('says five, not three', () => {
    expect(word('landing.stats.lang_value', 'en')).toBe('5 languages')
    expect(word('landing.stats.lang_value', 'ru')).toBe('5 языков')
    expect(word('landing.stats.lang_value', 'cs')).toBe('5 jazyků')
  })
})
