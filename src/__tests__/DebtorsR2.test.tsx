import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import Clients from '../pages/Clients'
import Visits from '../pages/Visits'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const page = { items: [], page: 1, per_page: 20, total: 0, pages: 0 }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  vi.mocked(api.get).mockImplementation((url, config) => {
    if (url === '/businesses/me/client-segments/builtin') return Promise.resolve({ data: [{ key: 'debtors', clients: 4 }] })
    if (url === '/businesses/me/client-segments') return Promise.resolve({ data: [] })
    if (url === '/businesses/me/client-tags') return Promise.resolve({ data: [] })
    if (url === '/businesses/me/client-fields') return Promise.resolve({ data: [] })
    if (url === '/clients/' || url === '/visits/') return Promise.resolve({ data: page })
    return routes({ '/businesses/me': { currency: 'EUR' } })(url, config)
  })
})

describe('debtors (R2)', () => {
  it('offers the debtors segment in the client list', async () => {
    signIn({ id: 2, role: 'business_owner' })
    renderWithProviders(<Clients />)
    const select = await screen.findByRole('combobox', { name: 'Segment' })
    expect(within(select).getByRole('option', { name: 'Owe for a visit (4)' })).toBeInTheDocument()
    await userEvent.selectOptions(select, 'debtors')
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/clients/', expect.objectContaining({
      params: expect.objectContaining({ segment: 'debtors' }) })))
  })

  it('lets the owner list the completed visits that are not fully paid', async () => {
    signIn({ id: 2, role: 'business_owner' })
    renderWithProviders(<Visits />)
    await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Status' }), 'unpaid')
    await waitFor(() => expect(api.get).toHaveBeenLastCalledWith('/visits/', expect.objectContaining({
      params: expect.objectContaining({ unpaid: true, status: undefined }) })))
  })

  it('does not offer the unpaid filter to staff', async () => {
    signIn({ id: 3, role: 'employee', employer_id: 2 })
    renderWithProviders(<Visits />)
    const status = await screen.findByRole('combobox', { name: 'Status' })
    expect(within(status).queryByRole('option', { name: 'Not fully paid' })).not.toBeInTheDocument()
  })
})
