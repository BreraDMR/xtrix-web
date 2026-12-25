import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Analytics from '../pages/Analytics'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

// W54: a role whose "reports" section is open shows the analytics; the money tabs need the money section too
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))
afterEach(() => { document.body.style.overflow = '' })

const mine = (role: string | null, reports: string, money: string, extra: Record<string, unknown> = {}) =>
  ({ role, sections: { reports, money, visits: 'view' }, hide_contacts: false, hide_amounts: false, ...extra })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation((url: string) => {
    const data: Record<string, unknown> = {
      '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
      '/businesses/me/roles/mine': permissions,
    }
    if (url in data) return Promise.resolve({ data: data[url] })
    if (url.startsWith('/analytics/retention/metrics')) return Promise.resolve({ data: {
      total_clients: 4, returning_clients: 2, retention_rate: 50, churn_rate: 50, average_visits_per_client: 1.5 } })
    return Promise.reject(new Error(`unexpected GET ${url}`))
  })
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 61, role: 'employee', employer_id: 1 })
})

it.each([
  ['readonly', 'view', true], ['custom:7', 'edit', true], [null, 'view', false], ['master', 'none', false],
])('shows Analytics in the menu for role %s with reports %s: %s', async (role, reports, shown) => {
  mockApi(mine(role, reports, 'none'))
  renderWithProviders(
    <MemoryRouter initialEntries={['/app/clients']}>
      <Routes><Route path="/app" element={<Layout />}><Route path="clients" element={<h1>Clients screen</h1>} /></Route></Routes>
    </MemoryRouter>, { router: false })
  const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
  if (shown) expect(await within(nav).findByRole('link', { name: 'Analytics' })).toBeInTheDocument()
  else {
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    expect(within(nav).queryByRole('link', { name: 'Analytics' })).not.toBeInTheDocument()
  }
})

const MONEY_TABS = ['Services & Specialists', 'Insights', 'Benchmarks', 'Sources and plan']

it('keeps the money tabs from a role that reads reports without money', async () => {
  mockApi(mine('custom:7', 'view', 'none'))
  renderWithProviders(<Analytics />)
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  const tabs = await screen.findByRole('tablist')
  expect(within(tabs).getByRole('tab', { name: 'Staff load' })).toBeInTheDocument()
  for (const name of MONEY_TABS) expect(within(tabs).queryByRole('tab', { name })).not.toBeInTheDocument()
})

it('keeps the money tabs from hidden amounts', async () => {
  mockApi(mine('custom:8', 'view', 'view', { hide_amounts: true }))
  renderWithProviders(<Analytics />)
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  const tabs = await screen.findByRole('tablist')
  expect(within(tabs).queryByRole('tab', { name: 'Insights' })).not.toBeInTheDocument()
})

it('shows every tab to a role that reads reports and money', async () => {
  mockApi(mine('readonly', 'view', 'view'))
  renderWithProviders(<Analytics />)
  const tabs = await screen.findByRole('tablist')
  for (const name of MONEY_TABS) expect(await within(tabs).findByRole('tab', { name })).toBeInTheDocument()
})
