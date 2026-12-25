import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Clients from '../pages/Clients'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const rows = [{ id: 1, full_name: 'Client 1', contact_phone: null, contact_email: null, gender: null }]

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
})

async function menuItems(staff = false) {
  renderWithProviders(<Clients />)
  await screen.findByText('Client 1')
  if (staff) {
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    await new Promise(resolve => setTimeout(resolve, 0))
  }
  await userEvent.click(screen.getByRole('button', { name: 'More actions' }))
  return within(screen.getByRole('menu', { name: 'More actions' })).getAllByRole('menuitem').map(item => item.textContent)
}

it.each([
  ['custom:3', 'edit', true], ['master', 'edit', true], ['readonly', 'view', false], [null, 'edit', false],
])('W63: duplicates in the clients menu for a staff role %s with clients %s: %s', async (role, level, shown) => {
  signIn({ id: 6, role: 'specialist', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': rows,
    '/businesses/me/roles/mine': { role, sections: { clients: level }, hide_contacts: false, hide_amounts: false } }))
  expect((await menuItems(true)).includes('Duplicates')).toBe(shown)
})

it('W63: the owner keeps the duplicates without asking for a role', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': rows }))
  expect(await menuItems()).toContain('Duplicates')
  expect(api.get).not.toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything())
})
