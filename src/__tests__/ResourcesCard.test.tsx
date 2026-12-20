import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ResourcesCard from '../components/business/ResourcesCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const services = [
  { id: 5, name: 'Massage', duration_minutes: 60, price: 900, is_active: true, specialist_id: 2 },
  { id: 6, name: 'Facial', duration_minutes: 40, price: 500, is_active: true, specialist_id: 2 },
]
let resources: Schema<'ResourceOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  resources = [{ id: 1, name: 'Cabinet', quantity: 2, service_ids: [5] }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/resources') return { data: resources }
    if (url === '/services/') return { data: { items: services, total: 2, page: 1, per_page: 100, pages: 1 } }
    throw new Error(`unexpected ${url}`)
  })
})

it('lists resources with how many there are and the services that use them', async () => {
  renderWithProviders(<ResourcesCard />)
  const row = (await screen.findByText('Cabinet')).closest('li')!
  expect(within(row).getByText(/× 2/)).toBeInTheDocument()
  expect(within(row).getByRole('checkbox', { name: 'Cabinet: Massage' })).toBeChecked()
  expect(within(row).getByRole('checkbox', { name: 'Cabinet: Facial' })).not.toBeChecked()
})

it('adds a resource with its services', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 2, name: 'Laser', quantity: 1, service_ids: [6] } })
  renderWithProviders(<ResourcesCard />)
  await screen.findByText('Cabinet')
  await userEvent.type(screen.getByLabelText('Resource name'), 'Laser')
  await userEvent.clear(screen.getByLabelText('How many'))
  await userEvent.type(screen.getByLabelText('How many'), '1')
  await userEvent.click(screen.getByRole('checkbox', { name: 'New resource: Facial' }))
  await userEvent.click(screen.getByRole('button', { name: 'Add resource' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/resources', {
    name: 'Laser', quantity: 1, service_ids: [6],
  }))
})

it('links a service to an existing resource', async () => {
  vi.mocked(api.put).mockResolvedValue({ data: { ...resources[0], service_ids: [5, 6] } })
  renderWithProviders(<ResourcesCard />)
  await userEvent.click(await screen.findByRole('checkbox', { name: 'Cabinet: Facial' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/resources/1', {
    name: 'Cabinet', quantity: 2, service_ids: [5, 6],
  }))
})

it('removes a resource after asking', async () => {
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  renderWithProviders(<ResourcesCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Remove Cabinet' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/resources/1'))
})
