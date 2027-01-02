// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import { fillShell, loadSiteWords, renderPage } from '../prerender/render'
import { translate } from '../i18n/runtime'
import type { OfferCatalogOut } from '../api/types'
import type { TranslationKey } from '../i18n/translations'

// XT-1215: / and /privacy are saved as ready HTML at build time, so a bot without JavaScript
// reads the words, questions with answers and prices. Every other address gets the empty app shell.
const root = resolve(__dirname, '..', '..')
const en = (key: TranslationKey) => translate(key, 'en')!
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/\s+/g, ' ')
const offer = (code: string, product: 'crm' | 'ai', price: string, visits: number) => ({
  code, product, name: code, description: null, status: 'approved', price, currency: 'CZK', interval: 'month',
  entitlements: { max_monthly_visits: visits, max_active_clients: null, daily_requests_limit: null, features: [] },
})
const catalog = {
  pilot_mode: false, checkout_available: false, registration_requires_invitation: false, email_available: false,
  version: 'test', offers: [offer('crm_starter_czk', 'crm', '200', 100), offer('crm_standard_czk', 'crm', '400', 300)],
} as unknown as OfferCatalogOut
const SHELL = '<!doctype html><html lang="en"><head><title>Xtrix</title><script src="/boot.js"></script></head><body><div id="root"></div></body></html>'

// the English home page is /en since XT-1216; / is Czech
beforeAll(loadSiteWords)

describe('ready HTML of the public pages', () => {
  it('the home page carries the title, the sections, every question with its answer and the prices', () => {
    const page = text(renderPage('/en', catalog).html)
    for (const key of ['landing.hero.title', 'landing.hero.subtitle', 'landing.pricing.title', 'landing.faq.title'] as TranslationKey[]) {
      expect(page, key).toContain(en(key))
    }
    for (const n of [1, 2, 3, 4, 5]) {
      expect(page).toContain(en(`landing.faq.q${n}` as TranslationKey))
      expect(page).toContain(en(`landing.faq.a${n}` as TranslationKey))
    }
    expect(page).toMatch(/CZK\s?200/)
    expect(page).toMatch(/CZK\s?400/)
  })

  it('without an answer from the API the build goes on and shows no prices', () => {
    const page = text(renderPage('/en', null).html)
    expect(page).toContain(en('landing.pricing.loading'))
    expect(page).not.toMatch(/CZK\s?200/)
  })

  it('the head gets the title, description and canonical of the page', () => {
    const html = fillShell(SHELL, '/privacy', renderPage('/privacy', null))
    expect(html).toContain('<title>Xtrix — Политика конфиденциальности</title>')
    expect(html).toMatch(/<meta name="description" content="Какие данные[^"]*">/)
    expect(html).toContain('<link rel="canonical" href="https://xtrix.cz/privacy">')
    expect(html).toContain('<html lang="ru" data-prerendered="/privacy">') // the notice is Russian only (XT-1235)
    expect(text(html)).toContain('Удаление.')
  })

  it('the home page meta is escaped and says what the page is', () => {
    const html = fillShell(SHELL, '/en', renderPage('/en', catalog))
    expect(html).toContain(`<title>Xtrix — ${en('landing.hero.title').replace(/&/g, '&amp;')}</title>`)
    expect(html).toContain('<link rel="canonical" href="https://xtrix.cz/en">')
    expect(html.indexOf('<div id="root"><')).toBeGreaterThan(0)
  })
})

describe('routing on Vercel', () => {
  type Rule = { source: string; destination: string }
  const rewrites = (JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')) as { rewrites: Rule[] }).rewrites
  // Vercel serves an existing file before rewrites, so / is the ready index.html
  const destination = (path: string) => rewrites.find(rule => new RegExp(`^${rule.source}$`).test(path))?.destination

  it('/privacy gets its own ready HTML', () => {
    expect(destination('/privacy')).toBe('/privacy.html')
  })

  it.each(['/app', '/app/clients/5', '/dashboard', '/login', '/booking/linia', '/manage'])('%s gets the empty app shell, not the home page', (path) => {
    expect(destination(path)).toBe('/app.html')
  })
})

describe('without JavaScript nothing hides', () => {
  it('scroll-reveal blocks are hidden only once the boot script marks the page', () => {
    const css = readFileSync(resolve(root, 'src/components/marketing/landing.css'), 'utf8')
    expect(css).not.toMatch(/(^|\n)\[data-reveal\] \{ opacity: 0/)
    expect(css).toMatch(/\.js \[data-reveal\] \{ opacity: 0/)
  })

  it('index.html loads the boot script before the page draws', () => {
    const html = readFileSync(resolve(root, 'index.html'), 'utf8')
    expect(html.indexOf('<script src="/boot.js"></script>')).toBeGreaterThan(0)
    expect(html.indexOf('/boot.js')).toBeLessThan(html.indexOf('</head>'))
  })
})

describe('boot script: no flash for whoever is not the ready page', () => {
  const source = readFileSync(resolve(root, 'public/boot.js'), 'utf8')
  const run = ({ prerendered = '/', path = '/', stored = {} as Record<string, string>, language = 'en-US', dark = false }) => {
    const classes = new Set<string>()
    const html = {
      classList: { add: (name: string) => classes.add(name) },
      getAttribute: (name: string) => (name === 'data-prerendered' ? prerendered : null),
    }
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    new Function('document', 'localStorage', 'navigator', 'location', 'matchMedia', source)(
      { documentElement: html },
      { getItem: (key: string) => stored[key] ?? null },
      { language },
      { pathname: path },
      () => ({ matches: dark }),
    )
    return classes
  }

  it('a guest sees the ready page at once, whatever language they read: the address decides it (XT-1216)', () => {
    expect([...run({})]).toEqual(['js'])
    expect([...run({ stored: { app_locale: 'en' }, language: 'cs-CZ' })]).toEqual(['js'])
    expect([...run({ stored: { app_locale: 'ru' } })]).toEqual(['js'])
    expect([...run({ language: 'cs-CZ' })]).toEqual(['js'])
  })

  it.each([
    ['a signed-in user', { stored: { auth_token: 'x' } }],
    ['a dark theme', { stored: { theme: 'dark' } }],
    ['a system dark theme', { stored: { theme: 'system' }, dark: true }],
    ['another address served this HTML', { path: '/app' }],
  ])('%s waits for the app instead of seeing the guest page', (_, options) => {
    expect(run(options).has('pr-wait')).toBe(true)
  })

  it('the empty app shell is left alone', () => {
    expect([...run({ prerendered: null as unknown as string, stored: { auth_token: 'x' } })]).toEqual(['js'])
  })
})
