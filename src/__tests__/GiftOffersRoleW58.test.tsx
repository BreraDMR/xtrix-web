import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Loyalty from '../pages/Loyalty'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W58: a role whose "settings" section is open keeps the salon's gift offers ("view" - sees them)
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}))

const mine = (role: string | null, settings: string, money: string) =>
  ({ role, sections: { settings, money, visits: 'view' }, hide_contacts: false, hide_amounts: false })
const offer = { id: 1, name: 'Spa Gift', description: null, kind: 'money', price: '40.00', face_value: '50.00',
  visits_count: null, validity_days: 60, service_ids: [], is_active: true, currency: 'EUR' }

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
    '/businesses/me/roles/mine': permissions,
    '/businesses/me/public-booking': { slug: 'alpha', enabled: true },
    '/businesses/me/gift-offers': [offer],
    '/businesses/me/gift-certificates': [],
    '/services/': [],
    '/loyalty/program': null,
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'specialist', employer_id: 1 })
})

it('lets settings "edit" add and change the offers', async () => {
  mockApi(mine('admin', 'edit', 'edit'))
  renderWithProviders(<Loyalty />)
  await userEvent.click(await screen.findByRole('tab', { name: 'Gift certificates' }))
  expect(await screen.findByText('Spa Gift')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Add offer' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Edit offer' })).toBeInTheDocument()
})

it('shows settings "view" the offers without changing them, and no certificates without money', async () => {
  mockApi(mine('custom:3', 'view', 'none'))
  renderWithProviders(<Loyalty />)
  await userEvent.click(await screen.findByRole('tab', { name: 'Gift certificates' }))
  expect(await screen.findByText('Spa Gift')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Add offer' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Edit offer' })).not.toBeInTheDocument()
  expect(vi.mocked(api.get).mock.calls.some(([url]) => String(url).startsWith('/businesses/me/gift-certificates'))).toBe(false)
})

it.each([[null, 'edit', 'edit'], ['master', 'none', 'none'], ['accountant', 'none', 'edit']])(
  'keeps the tab hidden for role %s with settings %s', async (role, settings, money) => {
    mockApi(mine(role, settings, money))
    renderWithProviders(<Loyalty />)
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    await screen.findByRole('tab', { name: 'Loyalty Levels' })
    expect(screen.queryByRole('tab', { name: 'Gift certificates' })).not.toBeInTheDocument()
  })
