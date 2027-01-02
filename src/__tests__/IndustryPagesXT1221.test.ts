// @vitest-environment node
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import * as prerender from '../prerender/render'
import { INDUSTRY_PAGES } from '../marketing/industryPages'
import { translate } from '../i18n/runtime'

// XT-1221: a Czech page for each field the search engines are asked about ("rezervační systém pro salon" ...),
// saved as ready HTML with its own title, description and canonical, linked from the industries of the Czech home.
const root = resolve(__dirname, '..', '..')
const SHELL = '<!doctype html><html lang="en"><head><title>Xtrix</title><script src="/boot.js"></script></head><body><div id="root"></div></body></html>'
const EXPECTED = ['/rezervacni-system-pro-salony', '/rezervacni-system-pro-autoservisy', '/rezervacni-system-pro-fyzioterapii']
const page = (path: string) => prerender.fillShell(SHELL, path, prerender.renderPage(path, null))
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ')
const head = (html: string, pattern: RegExp) => html.match(pattern)?.[1]

type Condition = { type: string; value?: string }
type Rule = { source: string; has?: Condition[]; missing?: Condition[]; headers?: { key: string; value: string }[]; destination?: string }
const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')) as { headers: Rule[]; rewrites: Rule[] }
const applies = (rule: Rule, host: string, path: string) =>
  new RegExp(`^${rule.source}$`).test(path)
  && (rule.has ?? []).every(c => c.type !== 'host' || c.value === host)
  && !(rule.missing ?? []).some(c => c.type === 'host' && c.value === host)

beforeAll(async () => {
  await prerender.loadSiteWords()
})

describe('pages for the fields people search for', () => {
  it('every expected field has its page', () => {
    expect(INDUSTRY_PAGES.map(industry => industry.path)).toEqual(expect.arrayContaining(EXPECTED))
  })

  it.each(EXPECTED)('%s is ready HTML in Czech with its own head', (path) => {
    expect(Object.keys(prerender.PRERENDERED)).toContain(path)
    const industry = INDUSTRY_PAGES.find(item => item.path === path)!
    const html = page(path)
    expect(html).toContain(`<html lang="cs" data-prerendered="${path}">`)
    expect(head(html, /<title>([^<]*)<\/title>/)).toBe(industry.title.replace(/&/g, '&amp;'))
    expect(head(html, /<meta name="description" content="([^"]*)">/)).toBe(industry.description.replace(/&/g, '&amp;'))
    expect(html).toContain(`<link rel="canonical" href="https://xtrix.cz${path}">`)
    // one version only: no hreflang that would point at a page in another language
    expect(html).not.toContain('hreflang=')
    const body = text(html)
    expect(body).toContain(industry.h1)
    for (const { title } of industry.pains) expect(body).toContain(title)
    for (const { q, a } of industry.faq) {
      expect(body).toContain(q)
      expect(body).toContain(a)
    }
  })

  it('each page has its own title, description and words, not the home page with one word changed', () => {
    const home = page('/')
    const titles = [head(home, /<title>([^<]*)<\/title>/), ...INDUSTRY_PAGES.map(industry => industry.title)]
    const descriptions = [head(home, /<meta name="description" content="([^"]*)">/), ...INDUSTRY_PAGES.map(industry => industry.description)]
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
    const questions = INDUSTRY_PAGES.flatMap(industry => industry.faq.map(item => item.q))
    expect(new Set(questions).size).toBe(questions.length)
  })
})

describe('found by search engines', () => {
  it.each(EXPECTED)('%s gets its ready HTML, not the app', (path) => {
    expect(vercel.rewrites.find(rule => applies(rule, 'xtrix.cz', path))?.destination).toBe(`${path}.html`)
  })

  it.each(EXPECTED)('%s is open like the home page: only the "site closed" rule hides it', (path) => {
    const open = vercel.headers.filter(rule => !(rule.has ?? []).some(c => c.type === 'host') && !(rule.missing ?? []).some(c => c.type === 'host'))
    expect(open.filter(rule => applies(rule, 'xtrix.cz', path)).flatMap(rule => rule.headers ?? [])
      .some(h => h.key === 'X-Robots-Tag')).toBe(false)
    // staging stays closed
    expect(vercel.headers.filter(rule => applies(rule, 'xtrix-crm.vercel.app', path)).flatMap(rule => rule.headers ?? [])
      .some(h => h.key === 'X-Robots-Tag' && h.value.includes('noindex'))).toBe(true)
  })

  it.each(EXPECTED)('%s is in sitemap.xml', (path) => {
    expect(readFileSync(resolve(root, 'public/sitemap.xml'), 'utf8')).toContain(`<loc>https://xtrix.cz${path}</loc>`)
  })

  it('the industries of the Czech home link to every page', () => {
    const html = page('/')
    for (const path of EXPECTED) expect(html).toContain(`href="${path}"`)
  })

  it('the English and Russian homes do not send people to a Czech text', () => {
    for (const home of ['/en', '/ru']) {
      const html = page(home)
      for (const path of EXPECTED) expect(html).not.toContain(`href="${path}"`)
    }
  })
})

// XT-1237: Xtrix is not a medical system - the physiotherapy page says so and promises no medical records
describe('physiotherapy without medical promises', () => {
  const PATH = '/rezervacni-system-pro-fyzioterapii'

  it('says it is not a medical information system', () => {
    expect(text(page(PATH))).toContain(translate('landing.industries.note', 'cs'))
  })

  it('its own words promise no records, anamnesis or medical questionnaires', () => {
    const industry = INDUSTRY_PAGES.find(item => item.path === PATH)!
    const words = [industry.lead, industry.description, ...industry.pains.map(p => p.text), ...industry.screens.map(s => s.text), ...industry.faq.map(f => f.a)]
      .join(' ').toLowerCase()
    for (const promise of ['dokumentac', 'anamnéz', 'zdravotní dotazník', 'lékařsk', 'zpráv']) expect(words, promise).not.toContain(promise)
  })
})
