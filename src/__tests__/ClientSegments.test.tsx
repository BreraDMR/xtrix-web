import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import Clients from '../pages/Clients'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

let saved: Schema<'ClientSegmentOut'>[]
const builtin: Schema<'ClientSegmentCountOut'>[] = [
  { key: 'new', clients: 4 }, { key: 'returning', clients: 10 }, { key: 'lost', clients: 7 }, { key: 'sleeping', clients: 3 },
  { key: 'no_next_visit', clients: 12 }, { key: 'birthday_week', clients: 1 }, { key: 'vip', clients: 2 }, { key: 'no_show', clients: 0 },
]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  saved = [{ id: 5, name: 'Lost blondes', filters: { segment: 'lost', tag: 'blonde' }, clients: 2,
    created_at: '2026-12-07T08:00:00Z', updated_at: '2026-12-07T08:00:00Z' }]
  vi.mocked(api.get).mockImplementation((url, config) => {
    if (url === '/businesses/me/client-segments/builtin') return Promise.resolve({ data: builtin })
    if (url === '/businesses/me/client-segments') return Promise.resolve({ data: saved })
    if (url === '/businesses/me/client-tags') return Promise.resolve({ data: [{ name: 'blonde', color: null, clients: 3 }] })
    if (url === '/businesses/me/client-fields') return Promise.resolve({ data: [] })
    if (url === '/clients/') return Promise.resolve({ data: { items: [], page: 1, per_page: 20, total: 0, pages: 0 } })
    return routes({})(url, config)
  })
})

const listCalledWith = (params: Record<string, unknown>) => waitFor(() => expect(api.get).toHaveBeenCalledWith(
  '/clients/', expect.objectContaining({ params: expect.objectContaining(params) })))

it('filters by a ready-made segment and shows how many are in each', async () => {
  renderWithProviders(<Clients />)
  const select = await screen.findByRole('combobox', { name: 'Segment' })
  expect(within(select).getByRole('option', { name: 'Asleep by their rhythm (3)' })).toBeInTheDocument()
  await userEvent.selectOptions(select, 'sleeping')
  await listCalledWith({ segment: 'sleeping' })
})

it('applies a saved segment with its filters', async () => {
  renderWithProviders(<Clients />)
  await userEvent.click(await screen.findByRole('button', { name: 'Lost blondes (2)' }))
  await listCalledWith({ segment: 'lost', tag: 'blonde' })
  expect(screen.getByRole('combobox', { name: 'Segment' })).toHaveValue('lost')
})

it('lets the owner save the current filters as a segment and delete one', async () => {
  vi.mocked(api.post).mockImplementation(async (_url, body) => {
    const created = { id: 6, ...(body as Schema<'ClientSegmentIn'>), clients: 3,
      created_at: '2026-12-07T09:00:00Z', updated_at: '2026-12-07T09:00:00Z' } as Schema<'ClientSegmentOut'>
    saved = [...saved, created]
    return { data: created }
  })
  vi.mocked(api.delete).mockImplementation(async () => {
    saved = saved.filter((item) => item.id !== 5)
    return { data: null }
  })
  renderWithProviders(<Clients />)
  await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Tag' }), 'blonde')
  await userEvent.click(screen.getByRole('button', { name: 'Save as segment' }))
  await userEvent.type(screen.getByRole('textbox', { name: 'Segment name' }), 'Blondes{Enter}')
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-segments', { name: 'Blondes', filters: { tag: 'blonde' } })
  expect(await screen.findByRole('button', { name: 'Blondes (3)' })).toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: 'Delete segment: Lost blondes' }))
  expect(api.delete).toHaveBeenCalledWith('/businesses/me/client-segments/5')
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Lost blondes (2)' })).not.toBeInTheDocument())
})

it('does not offer saving or deleting to staff', async () => {
  signIn({ id: 3, role: 'employee', employer_id: 2 })
  renderWithProviders(<Clients />)
  expect(await screen.findByRole('button', { name: 'Lost blondes (2)' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /Delete segment/ })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Save as segment' })).not.toBeInTheDocument()
})
