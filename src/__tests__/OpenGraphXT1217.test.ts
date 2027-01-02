// @vitest-environment node
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import * as prerender from '../prerender/render'
import { translate } from '../i18n/runtime'
import { INDUSTRY_PAGES } from '../marketing/industryPages'

// XT-1217: a link to a public page shows a picture, title and description in messengers and social networks.
// The tags are in the ready HTML (bots do not run JavaScript), in the language of the page; the 1200x630
// picture is our own file, and the noindex rule lets it and the favicon through.
const SHELL = '<!doctype html><html lang="en"><head><title>Xtrix</title><script src="/boot.js"></script></head><body><div id="root"></div></body></html>'
const root = resolve(__dirname, '..', '..')
const IMAGE = 'https://xtrix.cz/og-image.png'

const page = (path: string) => prerender.fillShell(SHELL, path, prerender.renderPage(path, null))
const decode = (value: string) => value.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const tags = (html: string, attr: 'property' | 'name') => {
  const found: Record<string, string[]> = {}
  for (const m of html.matchAll(new RegExp(`<meta ${attr}="([^"]+)" content="([^"]*)">`, 'g'))) (found[m[1]] ??= []).push(decode(m[2]))
  return found
}
const one = (found: Record<string, string[]>, key: string) => {
  expect(found[key], key).toHaveLength(1)
  return found[key][0]
}
const title = (html: string) => decode(html.match(/<title>([^<]*)<\/title>/)![1])
const description = (html: string) => decode(html.match(/<meta name="description" content="([^"]*)">/)![1])

beforeAll(async () => {
  await prerender.loadSiteWords()
})

describe('Open Graph and Twitter tags in the ready HTML', () => {
  const PAGES: [string, string, string][] = [
    ['/', 'cs_CZ', 'https://xtrix.cz/'], ['/en', 'en_US', 'https://xtrix.cz/en'], ['/ru', 'ru_RU', 'https://xtrix.cz/ru'],
    ...INDUSTRY_PAGES.map((industry): [string, string, string] => [industry.path, 'cs_CZ', `https://xtrix.cz${industry.path}`]),
  ]

  it.each(PAGES)('%s has every tag once, in the words of the page', (path, locale, url) => {
    const html = page(path)
    const og = tags(html, 'property')
    const tw = tags(html, 'name')
    expect(one(og, 'og:title')).toBe(title(html))
    expect(one(og, 'og:description')).toBe(description(html))
    expect(one(og, 'og:url')).toBe(url)
    expect(one(og, 'og:type')).toBe('website')
    expect(one(og, 'og:site_name')).toBe('Xtrix')
    expect(one(og, 'og:locale')).toBe(locale)
    expect(one(og, 'og:image')).toBe(IMAGE)
    expect(one(og, 'og:image:width')).toBe('1200')
    expect(one(og, 'og:image:height')).toBe('630')
    expect(one(og, 'og:image:alt')).not.toBe('')
    expect(one(tw, 'twitter:card')).toBe('summary_large_image')
    expect(one(tw, 'twitter:title')).toBe(title(html))
    expect(one(tw, 'twitter:description')).toBe(description(html))
    expect(one(tw, 'twitter:image')).toBe(IMAGE)
  })

  it('the home page tells the other language versions', () => {
    expect(tags(page('/en'), 'property')['og:locale:alternate']?.sort()).toEqual(['cs_CZ', 'ru_RU'])
    expect(tags(page('/rezervacni-system-pro-salony'), 'property')['og:locale:alternate']).toBeUndefined()
  })

  it('the Czech title is not the English one', () => {
    expect(one(tags(page('/'), 'property'), 'og:title')).toContain(translate('landing.hero.title', 'cs'))
  })

  it('/privacy has the tags too', () => {
    const og = tags(page('/privacy'), 'property')
    expect(one(og, 'og:url')).toBe('https://xtrix.cz/privacy')
    expect(one(og, 'og:image')).toBe(IMAGE)
  })
})

describe('the picture', () => {
  it('is a 1200x630 PNG of our own', () => {
    const file = resolve(root, 'public/og-image.png')
    expect(existsSync(file)).toBe(true)
    const png = readFileSync(file)
    expect(png.subarray(1, 4).toString()).toBe('PNG')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
    expect(png.length).toBeLessThan(300 * 1024) // messengers drop big pictures
  })

  type Condition = { type: string; value?: string }
  type Rule = { source: string; has?: Condition[]; missing?: Condition[]; headers?: { key: string; value: string }[] }
  const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')) as { headers: Rule[] }

  it.each(['/og-image.png', '/favicon.svg'])('%s is not under the noindex rule of private pages', (path) => {
    const rules = vercel.headers.filter(rule => !(rule.has ?? []).some(c => c.type === 'host'))
    const noindex = rules.filter(rule => new RegExp(`^${rule.source}$`).test(path)
      && !(rule.missing ?? []).some(c => c.type === 'host' && c.value === 'xtrix.cz'))
      .flatMap(rule => rule.headers ?? []).some(h => h.key === 'X-Robots-Tag')
    expect(noindex).toBe(false)
  })
})
