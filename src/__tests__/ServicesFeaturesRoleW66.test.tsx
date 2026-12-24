import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Services from '../pages/Services'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W66: "settings: edit" in a role lets a staff member switch the salon's features
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const mine = (role: string | null, settings: string) =>
  ({ role, sections: { settings, visits: 'view' }, hide_contacts: false, hide_amounts: false })
const feature = (key: string, enabled: boolean, paid = false) => ({ key, enabled, default: !paid, requires: [], paid })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/services/': [{ id: 1, name: 'Haircut', description: null, duration_minutes: 60, price: 900, is_active: true, specialist_id: 7 }],
    '/businesses/me/features': [feature('loyalty', true), feature('client_fields', true), feature('resources', true)],
    '/businesses/me/client-fields': [],
    '/businesses/me/resources': [],
    '/businesses/me/roles/mine': permissions,
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'employee', employer_id: 1, full_name: 'Desk Admin' })
})

it('lets a role with settings "edit" switch a feature', async () => {
  mockApi(mine('admin', 'edit'))
  vi.mocked(api.put).mockResolvedValue({ data: feature('loyalty', false) })
  renderWithProviders(<Services />)
  expect(await screen.findByRole('heading', { name: 'Features' })).toBeInTheDocument()
  const loyalty = screen.getByRole('checkbox', { name: 'Loyalty program' })
  expect(loyalty).toBeEnabled()
  await userEvent.click(loyalty)
  await vi.waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/features/loyalty', { enabled: false }))
  expect(screen.queryByText('Only the salon owner can switch features.')).not.toBeInTheDocument()
})

it.each([[null, 'edit'], ['custom:3', 'view'], ['master', 'none']])(
  'keeps the switches away from role %s with settings %s', async (role, settings) => {
    mockApi(mine(role, settings))
    renderWithProviders(<Services />)
    await screen.findByText('Haircut')
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    expect(screen.queryByRole('heading', { name: 'Features' })).not.toBeInTheDocument()
  })
