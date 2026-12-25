import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Clients from '../pages/Clients'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const rows = [{ id: 1, full_name: 'Client 1', contact_phone: null, contact_email: null, gender: null }]
const saved = [{ id: 5, name: 'Lost blondes', filters: { segment: 'lost' }, clients: 2,
  created_at: '2026-12-07T08:00:00Z', updated_at: '2026-12-07T08:00:00Z' }]

function mockApi(role: string | null, level: string) {
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': rows, '/businesses/me/client-segments': saved,
    '/businesses/me/client-tags': [{ name: 'blonde', color: null, clients: 3 }],
    '/businesses/me/roles/mine': { role, sections: { clients: level }, hide_contacts: false, hide_amounts: false } }))
}

async function rendered(staff: boolean) {
  renderWithProviders(<Clients />)
  await screen.findByText('Client 1')
  if (staff) {
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    await new Promise(resolve => setTimeout(resolve, 0))
  }
  await screen.findByRole('button', { name: 'Lost blondes (2)' })
}

async function menuItems() {
  await userEvent.click(screen.getByRole('button', { name: 'More actions' }))
  return within(screen.getByRole('menu', { name: 'More actions' })).getAllByRole('menuitem').map(item => item.textContent)
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
})

it.each([
  ['custom:3', 'edit', true], ['master', 'edit', true], ['readonly', 'view', false], [null, 'edit', false],
])('W64: segments and tags for a staff role %s with clients %s: %s', async (role, level, shown) => {
  signIn({ id: 6, role: 'specialist', employer_id: 9 })
  mockApi(role, level)
  await rendered(true)
  expect(!!screen.queryByRole('button', { name: 'Delete segment: Lost blondes' })).toBe(shown)
  expect((await menuItems()).includes('Client tags')).toBe(shown)
})

it('W64: a staff role opens the salon tags from the clients menu', async () => {
  signIn({ id: 6, role: 'specialist', employer_id: 9 })
  mockApi('custom:3', 'edit')
  await rendered(true)
  await userEvent.click(screen.getByRole('button', { name: 'More actions' }))
  await userEvent.click(screen.getByRole('menuitem', { name: 'Client tags' }))
  const panel = await screen.findByRole('dialog', { name: 'Client tags' })
  expect(await within(panel).findByText('blonde')).toBeInTheDocument()
  expect(within(panel).getAllByRole('heading', { name: 'Client tags' })).toHaveLength(1)
})

it('W64: the owner keeps the tags on the business page, the clients menu is unchanged', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  mockApi(null, 'none')
  await rendered(false)
  expect(screen.getByRole('button', { name: 'Delete segment: Lost blondes' })).toBeInTheDocument()
  expect(await menuItems()).toEqual(['Import Clients from Excel', 'Export', 'Duplicates'])
  expect(api.get).not.toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything())
})
