import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import LegacyVisitCurrencyCard from '../components/settings/LegacyVisitCurrencyCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

let preview: Schema<'LegacyVisitCurrencyOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
  preview = { unknown_visits: 42, first_visit_at: '2025-03-01T09:00:00Z', last_visit_at: '2026-10-30T15:00:00Z', business_currency: 'CZK' }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/legacy-visit-currency') return { data: preview }
    throw new Error(`unexpected ${url}`)
  })
})

it('stays hidden when every visit has a currency', async () => {
  preview = { ...preview, unknown_visits: 0 }
  const { container } = renderWithProviders(<LegacyVisitCurrencyCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})

it('stays hidden for anyone but the owner', async () => {
  vi.mocked(api.get).mockRejectedValue({ isAxiosError: true, response: { status: 403, data: {} } })
  const { container } = renderWithProviders(<LegacyVisitCurrencyCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})

it('states the currency of the old visits with the previewed count', async () => {
  vi.mocked(api.post).mockImplementation(async () => {
    preview = { ...preview, unknown_visits: 0 }
    return { data: { currency: 'EUR', updated_visits: 42 } }
  })
  renderWithProviders(<LegacyVisitCurrencyCard />)

  expect(await screen.findByText(/42 old visits have no currency/)).toBeInTheDocument()
  const currency = screen.getByLabelText('Currency of these visits')
  // the salon currency is the starting point, never applied by itself
  expect(currency).toHaveValue('CZK')
  expect(api.post).not.toHaveBeenCalled()
  await userEvent.selectOptions(currency, 'EUR')
  await userEvent.click(screen.getByRole('button', { name: 'Confirm the currency' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/legacy-visit-currency/confirm', { currency: 'EUR', expected_count: 42 })
  expect(await screen.findByText('42 visits now have the currency EUR.')).toBeInTheDocument()
})

it('reloads the count when it changed in between', async () => {
  vi.mocked(api.post).mockImplementationOnce(async () => {
    preview = { ...preview, unknown_visits: 43 }
    throw { isAxiosError: true, response: { status: 409, data: { error: {
      message: 'The number of visits without a currency changed. Check the preview again.', status_code: 409,
      detail: { code: 'legacy_currency_count_changed' } } } } }
  })
  renderWithProviders(<LegacyVisitCurrencyCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Confirm the currency' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Check the preview again.')
  expect(await screen.findByText(/43 old visits have no currency/)).toBeInTheDocument()
})
