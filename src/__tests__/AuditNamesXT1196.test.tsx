import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import AuditLog from '../pages/AuditLog'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1196: the journal names the master and the service instead of "#228", and the actor filter is a list of
// the salon's people instead of a user ID the owner does not know
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }))

const event = (id: number, changes: Record<string, unknown>) => ({
  id, action: 'visit.created', entity_type: 'visit', entity_id: 11, actor_user_id: 7, actor_name: 'Olga Owner',
  actor_role: 'business_owner', request_id: null, changes, created_at: '2026-10-20T10:00:00Z' })

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 7, role: 'business_owner', full_name: 'Olga Owner' })
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague' },
    '/businesses/me/audit': { items: [event(1, { specialist_id: 8, service_id: 140 }), event(2, { specialist_id: 99, service_id: 999 })],
      page: 1, pages: 1, per_page: 20, total: 2 },
    '/employees/': [{ id: 3, employee_user_id: 8, employee_user: { full_name: 'Mia Master', email: 'mia@example.test' } }],
    '/services/': [{ id: 140, name: 'Haircut' }],
  }) as never)
})

it('names the master and the service, and keeps the number of a removed one', async () => {
  renderWithProviders(<AuditLog />)
  const table = await screen.findByRole('table')
  expect(await within(table).findByText('Specialist: Mia Master · Service: Haircut')).toBeInTheDocument()
  expect(within(table).getByText('Specialist: #99 · Service: #999')).toBeInTheDocument()
})

it('picks the actor from the salon people', async () => {
  renderWithProviders(<AuditLog />)
  const filters = (await screen.findByRole('heading', { name: 'Filters' })).closest('form')!
  const actor = within(filters).getByRole('combobox', { name: 'Actor' })
  await waitFor(() => expect(within(actor).getByRole('option', { name: 'Mia Master' })).toBeInTheDocument())
  expect(within(actor).getByRole('option', { name: 'Olga Owner' })).toBeInTheDocument()
  await userEvent.selectOptions(actor, 'Mia Master')
  await userEvent.click(within(filters).getByRole('button', { name: 'Apply' }))
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/audit',
    { params: expect.objectContaining({ actor_user_id: 8 }) }))
})
