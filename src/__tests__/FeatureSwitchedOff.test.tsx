import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import ServiceForm from '../components/ServiceForm'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const off = (key: string) => [{ key, enabled: false, default: true, requires: [], paid: false }]
const yoga = { id: 6, name: 'Yoga', duration_minutes: 60, price: 10, is_active: true, specialist_id: 7, capacity: 8 }

beforeEach(() => { vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner', business_id: 1 }) })

it('hides the seats of a new service while group classes are off', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [], '/businesses/me/features': off('group_classes') }))
  renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
  await screen.findByPlaceholderText(/facial treatment/i)
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/features'))
  await vi.waitFor(() => expect(screen.queryByRole('spinbutton', { name: /seats/i })).not.toBeInTheDocument())
})

it('never shows the seats of a new service before it is known that group classes are on', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [] }))
  renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
  await screen.findByPlaceholderText(/facial treatment/i)
  expect(screen.queryByRole('spinbutton', { name: /seats/i })).not.toBeInTheDocument()
})

it('still shows the seats of an existing group class while group classes are off', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [], '/services/6': yoga,
    '/businesses/me/features': off('group_classes') }))
  renderWithProviders(<ServiceForm serviceId={6} onSuccess={() => {}} onCancel={() => {}} />)
  expect(await screen.findByRole('spinbutton', { name: /seats/i })).toHaveValue(8)
})
