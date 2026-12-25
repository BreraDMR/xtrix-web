import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'

import api from '../api/client'
import QueryError from '../components/QueryError'
import Analytics from '../pages/Analytics'
import Business from '../pages/Business'
import Dashboard from '../pages/Dashboard'
import Inbox from '../pages/Inbox'
import PayrollRules from '../pages/PayrollRules'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

// XT-1160: a page or block the api closes to this person says "no access", not "unable to load" / "no data" /
// "create a business" / empty lists with buttons
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

const NO_ACCESS = /You don't have access to this section/

function mockApi(extra: Record<string, unknown> = {}) {
  vi.mocked(api.get).mockImplementation((url: string) => {
    const data: Record<string, unknown> = {
      '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
      '/businesses/me/roles/mine': { role: 'master', sections: { visits: 'view' }, hide_contacts: false, hide_amounts: false },
      '/services': { items: [], total: 0 }, '/services/': { items: [], total: 0 },
      '/visits/': { items: [], total: 0, page: 1, per_page: 100, pages: 0 }, '/onboarding/me': null,
      ...extra,
    }
    if (url in data) return Promise.resolve({ data: data[url] })
    return Promise.reject(apiError(403, 'Forbidden'))
  })
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 61, role: 'specialist', employer_id: 1, business_id: 1 })
  mockApi()
})

it('says no access for a 403 instead of offering a retry', () => {
  renderWithProviders(<QueryError retry={vi.fn()} error={apiError(403, 'Forbidden')} />)
  expect(screen.getByText(NO_ACCESS)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Retry' })).not.toBeInTheDocument()
})

it('keeps the retry for other failures', () => {
  renderWithProviders(<QueryError retry={vi.fn()} error={apiError(500, 'Boom')} />)
  expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
})

it('closes the inbox for staff without access', async () => {
  renderWithProviders(<Inbox />)
  expect(await screen.findByText(NO_ACCESS)).toBeInTheDocument()
  expect(screen.queryByText('Unable to load data')).not.toBeInTheDocument()
})

it('does not offer a member of staff to create a business', async () => {
  renderWithProviders(<Business />)
  expect(await screen.findByText(NO_ACCESS)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /Create Business/ })).not.toBeInTheDocument()
  expect(screen.queryByText(/don't have a business yet/)).not.toBeInTheDocument()
})

it('closes the payroll rules instead of empty lists with buttons', async () => {
  renderWithProviders(<PayrollRules />)
  expect(await screen.findByText(NO_ACCESS)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /add|new/i })).not.toBeInTheDocument()
})

it('closes the analytics instead of "no data"', async () => {
  renderWithProviders(<Analytics />)
  expect(await screen.findByText(NO_ACCESS)).toBeInTheDocument()
  expect(screen.queryByText('No data available')).not.toBeInTheDocument()
})

it('leaves out the salon overview blocks staff may not read on Today', async () => {
  renderWithProviders(<Dashboard />)
  expect(await screen.findByText('Workday')).toBeInTheDocument()
  await new Promise((r) => setTimeout(r, 50))
  expect(screen.queryByText('Unable to load data')).not.toBeInTheDocument()
})
