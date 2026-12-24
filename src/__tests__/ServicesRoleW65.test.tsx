import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Services from '../pages/Services'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W65: "settings: edit" in a role lets a staff member keep the salon's client fields and resources
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const mine = (role: string | null, settings: string) =>
  ({ role, sections: { settings, visits: 'view' }, hide_contacts: false, hide_amounts: false })

function mockApi(permissions: ReturnType<typeof mine> | null, features: { key: string; enabled: boolean }[] = []) {
  vi.mocked(api.get).mockImplementation(routes({
    '/services/': [{ id: 1, name: 'Haircut', description: null, duration_minutes: 60, price: 900, is_active: true, specialist_id: 7 }],
    '/businesses/me/features': features,
    '/businesses/me/client-fields': [{ id: 3, label: 'Allergy', kind: 'text', options: [], required: false, position: 0 }],
    '/businesses/me/resources': [{ id: 4, name: 'Cabinet', quantity: 1, service_ids: [1] }],
    ...(permissions ? { '/businesses/me/roles/mine': permissions } : {}),
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'employee', employer_id: 1, full_name: 'Desk Admin' })
})

it.each(['admin', 'custom:3'])('shows the client fields and resources to role %s with settings "edit"', async (role) => {
  mockApi(mine(role, 'edit'))
  renderWithProviders(<Services />)
  expect(await screen.findByRole('heading', { name: 'Client fields' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Rooms and equipment' })).toBeInTheDocument()
  expect(await screen.findByText('Cabinet')).toBeInTheDocument()
})

it('leaves a card out when its feature is off', async () => {
  mockApi(mine('admin', 'edit'), [{ key: 'resources', enabled: false }])
  renderWithProviders(<Services />)
  expect(await screen.findByRole('heading', { name: 'Client fields' })).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Rooms and equipment' })).not.toBeInTheDocument()
})

it.each([[null, 'edit'], ['custom:3', 'view'], ['master', 'none']])(
  'keeps the cards away from role %s with settings %s', async (role, settings) => {
    mockApi(mine(role, settings))
    renderWithProviders(<Services />)
    await screen.findByText('Haircut')
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    expect(screen.queryByRole('heading', { name: 'Client fields' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Rooms and equipment' })).not.toBeInTheDocument()
  })

it('does not ask an owner for staff permissions', async () => {
  signIn({ id: 2, role: 'business_owner' })
  mockApi(null)
  renderWithProviders(<Services />)
  await screen.findByText('Haircut')
  expect(api.get).not.toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything())
  expect(screen.queryByRole('heading', { name: 'Client fields' })).not.toBeInTheDocument()
})
