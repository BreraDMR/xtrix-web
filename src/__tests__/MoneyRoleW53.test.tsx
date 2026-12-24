import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Finance from '../pages/Finance'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

// W53: a role whose "money" section is open shows the payments page and the accounts; "edit" keeps the books
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))
vi.mock('../components/payments/ServicePayments', () => ({ default: () => <section>Deposit desk</section> }))
afterEach(() => { document.body.style.overflow = '' })

const mine = (role: string | null, money: string, extra: Record<string, unknown> = {}) =>
  ({ role, sections: { money, reports: 'view', visits: 'view' }, hide_contacts: false, hide_amounts: false, ...extra })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation((url: string) => {
    const data: Record<string, unknown> = {
      '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
      '/businesses/me/roles/mine': permissions,
      '/expenses/categories': [],
      '/expenses/reports/profit': { revenue: 100, expenses: 30, profit: 70, profit_margin: 70, expenses_by_category: [] },
      '/analytics/payments/statistics': {
        card_payments: { total: 0, count: 0, percentage: 0 }, cash_payments: { total: 0, count: 0, percentage: 0 },
        transfer_payments: { total: 0, count: 0, percentage: 0 }, other_payments: { total: 0, count: 0, percentage: 0 },
        total_payments: 0, total_count: 0 },
      '/businesses/me/accounts': [{ id: 4, name: 'Cash desk', kind: 'cash', currency: 'EUR', payment_methods: ['cash'],
        opening_balance: 0, opening_date: '2026-12-01', balance: 120, archived: false }],
    }
    if (url in data) return Promise.resolve({ data: data[url] })
    if (url.startsWith('/expenses/?')) return Promise.resolve({ data: { items: [{ id: 8, amount: 30, currency: 'EUR',
      expense_date: '2026-12-10T12:00:00Z', category: null, payment_method: 'cash', description: 'Towels' }],
      page: 1, per_page: 100, pages: 1, total: 1 } })
    return Promise.reject(new Error(`unexpected GET ${url}`))
  })
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'employee', employer_id: 1 })
})

it.each([
  ['accountant', 'edit', {}, true], ['readonly', 'view', {}, true], [null, 'view', {}, false],
  ['master', 'none', {}, false], ['custom:5', 'edit', { hide_amounts: true }, false],
])('shows Payments in the menu for role %s with money %s %o: %s', async (role, money, extra, shown) => {
  mockApi(mine(role, money, extra))
  renderWithProviders(
    <MemoryRouter initialEntries={['/app/clients']}>
      <Routes><Route path="/app" element={<Layout />}><Route path="clients" element={<h1>Clients screen</h1>} /></Route></Routes>
    </MemoryRouter>, { router: false })
  const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
  if (shown) expect(await within(nav).findByRole('link', { name: 'Payments' })).toBeInTheDocument()
  else {
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    expect(within(nav).queryByRole('link', { name: 'Payments' })).not.toBeInTheDocument()
  }
})

it('lets "money: edit" add and delete expenses and keep the accounts', async () => {
  mockApi(mine('accountant', 'edit'))
  renderWithProviders(<Finance />)
  expect(await screen.findByText('Cash desk')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Add Expense' })).toBeInTheDocument()
  expect(await screen.findByRole('button', { name: 'Delete' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'New account' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Correction' })).toBeInTheDocument()
})

it('keeps "money: view" read only, statements included', async () => {
  mockApi(mine('readonly', 'view'))
  renderWithProviders(<Finance />)
  expect(await screen.findByText('Cash desk')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Statement' })).toBeInTheDocument()
  await screen.findByText('Towels')
  expect(screen.queryByRole('button', { name: 'Add Expense' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'New account' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Correction' })).not.toBeInTheDocument()
})
