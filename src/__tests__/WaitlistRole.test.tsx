import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Waitlist from '../pages/Waitlist'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn() },
}))

const entry = { id: 4, full_name: 'Wait Guest', email: null, phone: null, language: 'en', service_id: 7,
  service_name: 'Wait Cut', specialist_id: null, specialist_name: null, preferred_date_from: '2026-12-28',
  preferred_date_to: '2026-12-28', time_preference: 'morning', status: 'active', created_at: '2026-12-23T10:00:00Z',
  latest_offer: null }
const page = { items: [entry], total: 1, page: 1, per_page: 20, pages: 1 }

function mine(level: string) {
  return { role: 'custom:3', sections: { visits: level }, hide_contacts: true, hide_amounts: false }
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
})

it('W61: a staff role with visits view sees the requests without closing them', async () => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/waitlist': page, '/services/': [],
    '/businesses/me/roles/mine': mine('view') }))
  renderWithProviders(<Waitlist />)
  expect(await screen.findByText('Wait Guest')).toBeInTheDocument()
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  expect(screen.queryByRole('button', { name: 'Close request' })).not.toBeInTheDocument()
})

it('W61: a staff role with visits edit closes them, hidden contacts leave no empty line', async () => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/waitlist': page, '/services/': [],
    '/businesses/me/roles/mine': mine('edit') }))
  renderWithProviders(<Waitlist />)
  expect(await screen.findByRole('button', { name: 'Close request' })).toBeInTheDocument()
  expect(screen.getByText('Wait Guest').parentElement?.querySelectorAll('p')).toHaveLength(1)
})

it('W61: the owner keeps closing without asking for a role', async () => {
  signIn({ id: 5, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/waitlist': { ...page, items: [{ ...entry, email: 'g@example.com' }] },
    '/services/': [] }))
  renderWithProviders(<Waitlist />)
  expect(await screen.findByRole('button', { name: 'Close request' })).toBeInTheDocument()
  expect(screen.getByText('g@example.com')).toBeInTheDocument()
  expect(api.get).not.toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything())
})
