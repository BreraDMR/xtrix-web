import { beforeEach, expect, it, vi } from 'vitest'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.lang = 'en'
  vi.resetModules()
})

// index.html says lang="en"; after a reload the saved language has to reach the page too,
// not only when someone switches it in this tab
it('marks the page with the saved language right after a reload', async () => {
  localStorage.setItem('app_locale', 'ru')
  const { useLocaleStore } = await import('../store/localeStore')
  expect(useLocaleStore.getState().locale).toBe('ru')
  expect(document.documentElement.lang).toBe('ru')
})

it('marks the page with the browser language when nothing is saved', async () => {
  vi.spyOn(navigator, 'language', 'get').mockReturnValue('cs-CZ')
  await import('../store/localeStore')
  expect(document.documentElement.lang).toBe('cs')
})
