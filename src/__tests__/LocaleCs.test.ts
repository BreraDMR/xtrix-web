import { beforeEach, expect, it, vi } from 'vitest'

import translations from '../i18n/translations'

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
})

it('keeps Czech texts under cs, the ISO code', () => {
  const sample = translations['nav.inbox'] as Record<string, string>
  expect(sample.cs).toBe('Doručené')
  expect('cz' in sample).toBe(false)
})

it('moves a saved cz choice to cs', async () => {
  localStorage.setItem('app_locale', 'cz')
  const { useLocaleStore } = await import('../store/localeStore')
  expect(useLocaleStore.getState().locale).toBe('cs')
  expect(localStorage.getItem('app_locale')).toBe('cs')
})

it('picks Czech for a Czech browser', async () => {
  vi.spyOn(navigator, 'language', 'get').mockReturnValue('cs-CZ')
  const { useLocaleStore } = await import('../store/localeStore')
  expect(useLocaleStore.getState().locale).toBe('cs')
})
