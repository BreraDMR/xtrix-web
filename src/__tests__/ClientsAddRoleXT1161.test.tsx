import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Clients from '../pages/Clients'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1161: "Add client" (and the other client edits) only for those the api lets edit clients
vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const rows = [{ id: 1, full_name: 'Client 1', contact_phone: null, contact_email: null, gender: null }]

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
})

async function staff(role: string | null, clients: string) {
  signIn({ id: 6, role: 'specialist', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': rows,
    '/businesses/me/roles/mine': { role, sections: { clients }, hide_contacts: false, hide_amounts: false } }))
  renderWithProviders(<Clients />)
  await screen.findByText('Client 1')
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  await new Promise(resolve => setTimeout(resolve, 0))
}

it.each([['readonly', 'view'], [null, 'view']])('hides "Add client" from a staff role %s that only views clients', async (role, level) => {
  await staff(role, level)
  expect(screen.queryByRole('button', { name: 'Add Client' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^Edit/ })).not.toBeInTheDocument()
})

it.each([['custom:3', 'edit'], [null, 'edit']])('shows "Add client" to a staff role %s that edits clients', async (role, level) => {
  await staff(role, level)
  expect(await screen.findByRole('button', { name: 'Add Client' })).toBeInTheDocument()
})

it('the owner keeps "Add client"', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': rows }))
  renderWithProviders(<Clients />)
  expect(await screen.findByRole('button', { name: 'Add Client' })).toBeInTheDocument()
})
