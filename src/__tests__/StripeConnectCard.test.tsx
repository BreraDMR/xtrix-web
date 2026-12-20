import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import StripeConnectCard from '../components/business/StripeConnectCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

let status: Schema<'PaymentConnectStatusOut'>
const assign = vi.fn()

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  status = { available: true, connected: false, charges_enabled: false, payouts_enabled: false, details_submitted: false }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/payments/connect') return { data: status }
    throw new Error(`unexpected ${url}`)
  })
  vi.stubGlobal('location', { ...window.location, assign })
})

it('sends the owner to Stripe to connect the salon account', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { url: 'https://connect.stripe.com/setup/e/acct_1/x' } })
  renderWithProviders(<StripeConnectCard />)

  await userEvent.click(await screen.findByRole('button', { name: 'Connect Stripe' }))
  expect(api.post).toHaveBeenCalledWith('/payments/connect/onboarding')
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://connect.stripe.com/setup/e/acct_1/x'))
})

it('says when the account takes payments', async () => {
  status = { ...status, connected: true, charges_enabled: true, payouts_enabled: true, details_submitted: true }
  renderWithProviders(<StripeConnectCard />)
  expect(await screen.findByText(/deposits go to the salon's stripe account/i)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Connect Stripe' })).not.toBeInTheDocument()
})

it('asks to finish an account Stripe has not cleared yet', async () => {
  status = { ...status, details_submitted: true }
  renderWithProviders(<StripeConnectCard />)
  expect(await screen.findByText(/stripe is still checking the account/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Continue in Stripe' })).toBeInTheDocument()
})

it('stays hidden when the server takes no card payments', async () => {
  status = { ...status, available: false }
  const { container } = renderWithProviders(<StripeConnectCard />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})
