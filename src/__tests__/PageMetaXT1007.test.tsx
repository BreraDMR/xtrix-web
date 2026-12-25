import { afterEach, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { renderHook } from '@testing-library/react'
import { usePageMeta } from '../hooks/usePageMeta'

// XT-1007: every public page says its own title, description and canonical address on xtrix.cz
afterEach(() => { document.head.innerHTML = '' })

it('sets the title, the description and the canonical address of the page', () => {
  renderHook(() => usePageMeta({ title: 'Xtrix — CRM pro salony', description: 'Rezervace a klienti', path: '/privacy' }))
  expect(document.title).toBe('Xtrix — CRM pro salony')
  expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe('Rezervace a klienti')
  expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://xtrix.cz/privacy')
})

it('the landing and the privacy page use it', () => {
  for (const page of ['Landing', 'Privacy']) {
    expect(readFileSync(resolve(__dirname, '..', 'pages', `${page}.tsx`), 'utf8'), page).toMatch(/usePageMeta\(/)
  }
})
