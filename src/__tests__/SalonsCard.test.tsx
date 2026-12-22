import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import SalonsCard from '../components/business/SalonsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

let salons: Schema<'OwnedSalonOut'>[]
const assign = vi.fn()

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  salons = [{ id: 1, name: 'Lotos Centre', active: true }, { id: 2, name: 'Lotos Smíchov', active: false }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/mine') return { data: salons }
    if (url === '/businesses/me') return { data: { id: 1, name: 'Lotos Centre', timezone: 'Europe/Prague', currency: 'CZK' } }
    throw new Error(`unexpected ${url}`)
  })
  vi.stubGlobal('location', { ...window.location, assign })
})

it('lists the salons and marks the one the owner works in', async () => {
  renderWithProviders(<SalonsCard />)
  expect(await screen.findByText('Lotos Centre')).toBeInTheDocument()
  expect(screen.getByText('Lotos Smíchov')).toBeInTheDocument()
  expect(screen.getByText('You are here')).toBeInTheDocument()
  expect(screen.getAllByRole('button', { name: 'Switch' })).toHaveLength(1)
})

it('switches to another salon and reloads the app', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 2 } })
  renderWithProviders(<SalonsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Switch' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/2/activate')
  // everything cached is about the old salon, so start the app over
  await waitFor(() => expect(assign).toHaveBeenCalledWith('/app'))
})

it('opens another salon in the zone and currency of the current one', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { id: 3 } })
  renderWithProviders(<SalonsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Open another salon' }))
  await userEvent.type(screen.getByLabelText('Name of the new salon'), 'Lotos Brno')
  await userEvent.click(screen.getByRole('button', { name: 'Open salon' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/', {
    name: 'Lotos Brno', business_type: 'salon', timezone: 'Europe/Prague', currency: 'CZK',
  })
  await waitFor(() => expect(assign).toHaveBeenCalledWith('/app/business'))
})

it('falls back to the browser zone when the current salon is not known', async () => {
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/mine') return { data: salons }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.post).mockResolvedValue({ data: { id: 3 } })
  renderWithProviders(<SalonsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Open another salon' }))
  await userEvent.type(screen.getByLabelText('Name of the new salon'), 'Lotos Brno')
  await userEvent.click(screen.getByRole('button', { name: 'Open salon' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/', {
    name: 'Lotos Brno', business_type: 'salon', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  })
})

it('shows the error when switching fails', async () => {
  vi.mocked(api.post).mockRejectedValue(new Error('boom'))
  renderWithProviders(<SalonsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Switch' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not switch the salon')
  expect(assign).not.toHaveBeenCalled()
})
