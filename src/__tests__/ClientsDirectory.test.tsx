import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import Clients from '../pages/Clients'
import api from '../api/client'
import type { operations } from '../api/schema'
type ClientQuery = NonNullable<operations['list_clients_clients__get']['parameters']['query']>
import { exportData } from '../utils/export'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn() } }))
vi.mock('../utils/export', async importOriginal => ({
  ...await importOriginal<typeof import('../utils/export')>(), exportData: vi.fn(),
}))

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 2, role: 'specialist' })
})

describe('client directory controls', () => {
  it('filters by a salon field and its value', async () => {
    vi.mocked(api.get).mockImplementation((url, config) => {
      if (url === '/businesses/me/client-fields') {
        return Promise.resolve({ data: [{ id: 4, label: 'Skin type', kind: 'select', options: ['dry', 'oily'],
          required: false, in_card: true, position: 0 }] })
      }
      if (url !== '/clients/') return routes({})(url, config)
      return Promise.resolve({ data: { items: [], page: 1, per_page: 20, total: 0, pages: 0 } })
    })
    renderWithProviders(<Clients />)
    await userEvent.selectOptions(await screen.findByLabelText('Salon field'), '4')
    await userEvent.selectOptions(screen.getByLabelText('Value'), 'oily')
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/clients/', expect.objectContaining({
      params: expect.objectContaining({ field_id: 4, field_value: 'oily' }) })))
  })

  it.each([`q=${'x'.repeat(201)}`, 'gender=unknown'])('can clear an invalid saved filter without reloading: %s', async query => {
    vi.mocked(api.get).mockImplementation((url, config) => {
      if (url !== '/clients/') return routes({})(url, config)
      const params = (config?.params as ClientQuery | undefined) ?? {}
      if ((params.q?.length ?? 0) > 200 || (params.gender && params.gender !== 'female')) {
        return Promise.reject(apiError(422, 'Invalid filter'))
      }
      return Promise.resolve({ data: { items: [{ id: 1, full_name: 'Recovered client' }], page: 1,
        per_page: 20, total: 1, pages: 1 } })
    })
    renderWithProviders(<MemoryRouter initialEntries={[`/clients?${query}`]}><Clients /></MemoryRouter>, { router: false })
    await screen.findByRole('alert')
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /clear filters/i }))
    expect(await screen.findByText('Recovered client')).toBeInTheDocument()
    expect(screen.getByRole('searchbox')).toHaveValue('')
  })

  it('searches from the first page and clears both the filter and its visible input', async () => {
    const clients = Array.from({ length: 22 }, (_, index) => ({
      id: index + 1, full_name: `Client ${String(index + 1).padStart(2, '0')}`,
      contact_phone: null, contact_email: null, gender: null,
    }))
    vi.mocked(api.get).mockImplementation((url, config) => {
      if (url !== '/clients/') return routes({})(url, config)
      const { page = 1, per_page = 20, q = '' } = (config?.params as ClientQuery | undefined) ?? {}
      const found = clients.filter(row => row.full_name.toLowerCase().includes(String(q).toLowerCase()))
      return Promise.resolve({ data: { items: found.slice((page - 1) * per_page, page * per_page),
        total: found.length, page, per_page, pages: Math.ceil(found.length / per_page) } })
    })
    renderWithProviders(<Clients />)
    await userEvent.click(await screen.findByRole('button', { name: '2' }))
    expect(await screen.findByText('Client 22')).toBeInTheDocument()
    const search = screen.getByRole('searchbox')
    await userEvent.type(search, 'Client 01')
    expect(await screen.findByText('Client 01')).toBeInTheDocument()
    expect(screen.queryByText('Client 22')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /clear filters/i }))
    expect(search).toHaveValue('')
    expect(await screen.findByText('Client 02')).toBeInTheDocument()
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/clients/', expect.objectContaining({
      params: expect.objectContaining({ page: 1 }),
    })))
  })

  it('uses server totals beyond 100 records and searches the whole allowed collection', async () => {
    vi.mocked(api.get).mockImplementation((url, config) => {
      if (url !== '/clients/') return routes({})(url, config)
      const params = (config?.params as ClientQuery | undefined) ?? {}
      const found = params.q ? [{ id: 125, full_name: 'Last client' }] :
        Array.from({ length: 20 }, (_, i) => ({ id: i + 1, full_name: `First page ${i}` }))
      return Promise.resolve({ data: { items: found, total: params.q ? 1 : 125,
        page: 1, per_page: 20, pages: params.q ? 1 : 7 } })
    })
    renderWithProviders(<Clients />)
    expect(await screen.findByText('First page 0')).toBeInTheDocument()
    expect(screen.getByText(/of 125/i)).toBeInTheDocument()
    await userEvent.type(screen.getByRole('searchbox'), 'Last client')
    expect(await screen.findByText('Last client')).toBeInTheDocument()
    expect(screen.queryByText('First page 0')).not.toBeInTheDocument()
  })

  it('exports the whole allowed result rather than the visible page', async () => {
    const rows = Array.from({ length: 125 }, (_, id) => ({ id: id + 1, full_name: `Allowed client ${id + 1}` }))
    vi.mocked(api.get).mockImplementation((url, config) => {
      if (url !== '/clients/') return routes({})(url, config)
      const { page = 1, per_page = 20 } = (config?.params as ClientQuery | undefined) ?? {}
      return Promise.resolve({ data: { items: rows.slice((page - 1) * per_page, page * per_page),
        total: 125, page, per_page, pages: Math.ceil(125 / per_page) } })
    })
    renderWithProviders(<Clients />)
    await screen.findByText('Allowed client 1')
    expect(screen.queryByText('Allowed client 125')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'More actions' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Export' }))
    expect(await screen.findByText('125 items')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Export' }))
    await waitFor(() => expect(exportData).toHaveBeenCalledWith(expect.objectContaining({ data: rows })))
  })
})


describe('client directory loyalty', () => {
  it('shows each balance from the list itself, one request for the page', async () => {
    vi.mocked(api.get).mockImplementation((url, config) => {
      if (url !== '/clients/') return routes({})(url, config)
      return Promise.resolve({ data: { items: [
        { id: 1, full_name: 'Gold client', created_at: '2026-01-01T00:00:00Z', loyalty: { points: 50, level_name: 'Gold',
          cashback_balances: [{ currency: 'CZK', amount: '10.50', requires_review: false }, { currency: 'EUR', amount: '2.00', requires_review: false }] } },
        { id: 2, full_name: 'New client', created_at: '2026-01-01T00:00:00Z', loyalty: { points: 0, level_name: null, cashback_balances: [] } },
      ], page: 1, per_page: 20, total: 2, pages: 1 } })
    })
    renderWithProviders(<MemoryRouter initialEntries={['/clients']}><Clients /></MemoryRouter>, { router: false })
    expect(await screen.findByText('Gold')).toBeInTheDocument()
    expect(screen.getByText(/^50 Points$/)).toBeInTheDocument()
    // each wallet keeps its own currency, nothing is added up or converted
    expect(screen.getByText(/10\.50 Kč Cashback/)).toBeInTheDocument()
    expect(screen.getByText(/2\.00 € Cashback/)).toBeInTheDocument()
    expect(vi.mocked(api.get).mock.calls.filter(([url]) => String(url).startsWith('/loyalty/'))).toEqual([])
  })
})

// W42: when each client last came and how many times, sortable on the server
describe('last visit and visit count in the directory', () => {
  const serve = () => vi.mocked(api.get).mockImplementation((url, config) => {
    if (url !== '/clients/') return routes({})(url, config)
    return Promise.resolve({ data: { page: 1, per_page: 20, total: 2, pages: 1, items: [
      { id: 1, full_name: 'Regular Rita', last_visit_at: '2026-12-20T09:00:00Z', visits_count: 7, created_at: '2026-01-01T00:00:00Z' },
      { id: 2, full_name: 'Never Nina', last_visit_at: null, visits_count: 0, created_at: '2026-01-01T00:00:00Z' },
    ] } })
  })

  it('shows the last visit day and the count in each row', async () => {
    serve()
    renderWithProviders(<Clients />)
    const rita = (await screen.findByText('Regular Rita')).closest('tr')!
    expect(rita).toHaveTextContent(new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' }).format(new Date('2026-12-20T09:00:00Z')))
    expect(rita.querySelector('[data-visits-count]')).toHaveTextContent('7')
    const nina = screen.getByText('Never Nina').closest('tr')!
    expect(nina.querySelector('[data-last-visit]')).toHaveTextContent('—')
  })

  it('sorts by the last visit and by the count on the server, and keeps it in the address', async () => {
    serve()
    renderWithProviders(<Clients />)
    await screen.findByText('Regular Rita')
    await userEvent.click(screen.getByRole('button', { name: 'Last visit' }))
    await waitFor(() => expect(api.get).toHaveBeenLastCalledWith('/clients/', expect.objectContaining({
      params: expect.objectContaining({ sort_by: 'last_visit_at', sort_order: 'asc' }) })))
    await userEvent.click(screen.getByRole('button', { name: 'Visits' }))
    await waitFor(() => expect(api.get).toHaveBeenLastCalledWith('/clients/', expect.objectContaining({
      params: expect.objectContaining({ sort_by: 'visits_count' }) })))
  })

  it('opens with the sort from the address', async () => {
    serve()
    renderWithProviders(<MemoryRouter initialEntries={['/clients?sort=last_visit_at&order=desc']}><Clients /></MemoryRouter>, { router: false })
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/clients/', expect.objectContaining({
      params: expect.objectContaining({ sort_by: 'last_visit_at', sort_order: 'desc' }) })))
  })
})
