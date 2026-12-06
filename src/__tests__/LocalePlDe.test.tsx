import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import translations from '../i18n/translations'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { renderWithProviders, resetStores } from '../test/render'

beforeEach(() => {
  localStorage.clear()
  vi.resetModules()
  resetStores()
})

it('has every text in Polish and German', () => {
  const missing = Object.entries(translations)
    .filter(([, texts]) => !(texts as Record<string, string>).pl || !(texts as Record<string, string>).de)
    .map(([key]) => key)
  expect(missing).toEqual([])
})

it.each([['pl-PL', 'pl'], ['de-AT', 'de']])('picks %s from the browser', async (tag, code) => {
  vi.spyOn(navigator, 'language', 'get').mockReturnValue(tag)
  const { useLocaleStore } = await import('../store/localeStore')
  expect(useLocaleStore.getState().locale).toBe(code)
})

it('offers all five languages', async () => {
  renderWithProviders(<LanguageSwitcher />)
  await userEvent.click(screen.getByRole('button', { name: /Language/ }))
  for (const label of ['CZ', 'PL', 'DE', 'RU', 'EN']) {
    expect(screen.getByRole('button', { name: label })).toBeInTheDocument()
  }
})
