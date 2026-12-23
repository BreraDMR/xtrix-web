import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Loyalty from '../pages/Loyalty'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W57: a role whose "campaigns" section is open (and who sees the money) keeps the loyalty program and promo codes
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}))

const mine = (role: string | null, campaigns: string, money: string) =>
  ({ role, sections: { campaigns, money, visits: 'view' }, hide_contacts: false, hide_amounts: false })
const program = { id: 1, business_id: 1, program_type: 'cashback', cashback_percent: 5, points_per_currency: 1,
  use_levels: false, birthday_bonus_enabled: false, is_active: true, max_bonus_payment_percent: 100 }
const code = { id: 1, code: 'SPRING10', percent: '10.00', amount: null, currency: null, starts_on: null, ends_on: null,
  max_uses: null, once_per_client: true, is_active: true, uses: 0 }

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
    '/businesses/me/roles/mine': permissions,
    '/loyalty/program': program,
    '/loyalty/levels': [],
    '/loyalty/promotions': [],
    '/loyalty/promo-codes': [code],
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'specialist', employer_id: 1 })
})

it('lets campaigns "edit" with money change the program and make promo codes', async () => {
  mockApi(mine('admin', 'edit', 'edit'))
  renderWithProviders(<Loyalty />)
  expect(await screen.findByRole('button', { name: 'Edit Program' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Promo codes' }))
  expect(await screen.findByText('SPRING10')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Add code' })).toBeInTheDocument()
})

it('shows campaigns "view" the codes without changing anything', async () => {
  mockApi(mine('readonly', 'view', 'view'))
  renderWithProviders(<Loyalty />)
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  await userEvent.click(await screen.findByRole('button', { name: 'Promo codes' }))
  expect(await screen.findByText('SPRING10')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Add code' })).not.toBeInTheDocument()
  expect(screen.getByRole('checkbox', { name: /SPRING10/ })).toBeDisabled()
  expect(screen.queryByRole('button', { name: 'Edit Program' })).not.toBeInTheDocument()
})

it.each([[null, 'edit', 'edit'], ['custom:3', 'edit', 'none'], ['master', 'none', 'none']])(
  'keeps the old rule for role %s with campaigns %s and money %s', async (role, campaigns, money) => {
    mockApi(mine(role, campaigns, money))
    renderWithProviders(<Loyalty />)
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    await screen.findByRole('button', { name: 'Loyalty Levels' })
    expect(screen.queryByRole('button', { name: 'Promo codes' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Edit Program' })).not.toBeInTheDocument()
  })
