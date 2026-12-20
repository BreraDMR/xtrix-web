import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientDuplicates from '../components/clients/ClientDuplicates'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

let merges: Schema<'ClientMergeOut'>[]
const groups: Schema<'DuplicateGroupOut'>[] = [{ reason: 'phone', clients: [
  { id: 1, full_name: 'Jana Nova', contact_phone: '+420777123456', contact_email: null },
  { id: 2, full_name: 'Jana N.', contact_phone: '777123456', contact_email: 'jana@example.com' },
] }]
const preview: Schema<'MergePreviewOut'> = {
  keep: groups[0].clients[0], merge: groups[0].clients[1],
  moves: [{ area: 'visits', count: 3 }, { area: 'notes', count: 1 }],
  tags_after: ['vip', 'blonde'], contacts_to_add: ['jana@example.com'], keep_card_shared: false, merge_card_shared: true,
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  merges = []
  vi.mocked(api.get).mockImplementation(async (url, config) => {
    if (url === '/businesses/me/client-duplicates') return { data: merges.length ? [] : groups }
    if (url === '/businesses/me/client-duplicates/merges') return { data: merges }
    if (url === '/businesses/me/client-duplicates/preview') {
      expect(config?.params).toEqual({ keep: 1, merge: 2 })
      return { data: preview }
    }
    throw new Error(`unexpected ${url}`)
  })
})

it('previews and merges a duplicate into the chosen card', async () => {
  vi.mocked(api.post).mockImplementation(async () => {
    merges = [{ id: 9, keep_id: 1, merge_id: 2, moved: [{ area: 'visits', count: 3 }], left: [],
      created_at: '2026-12-07T09:00:00Z', undone_at: null }]
    return { data: merges[0] }
  })
  renderWithProviders(<ClientDuplicates />)
  const group = (await screen.findByText('Same phone')).closest('section')!
  expect(within(group).getByRole('radio', { name: /Jana Nova/ })).toBeChecked()
  await userEvent.click(within(group).getByRole('button', { name: 'Merge Jana N. into Jana Nova' }))

  const moves = await screen.findByRole('region', { name: 'What moves' })
  expect(within(moves).getByText('Visits: 3')).toBeInTheDocument()
  expect(within(moves).getByText('Notes: 1')).toBeInTheDocument()
  expect(within(moves).getByText(/vip, blonde/)).toBeInTheDocument()
  expect(within(moves).getByText(/jana@example.com/)).toBeInTheDocument()
  expect(within(moves).getByText(/also a client of another salon/i)).toBeInTheDocument()
  await userEvent.click(within(moves).getByRole('button', { name: 'Merge' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-duplicates/merge', { keep: 1, merge: 2 })
  expect(await screen.findByRole('button', { name: 'Undo' })).toBeInTheDocument()
})

it('chooses which card stays and undoes a merge', async () => {
  merges = [{ id: 9, keep_id: 1, merge_id: 2, moved: [], left: [], created_at: '2026-12-07T09:00:00Z', undone_at: null }]
  vi.mocked(api.post).mockResolvedValue({ data: { ...merges[0], undone_at: '2026-12-07T09:05:00Z' } })
  renderWithProviders(<ClientDuplicates />)
  await userEvent.click(await screen.findByRole('button', { name: 'Undo' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-duplicates/merges/9/undo')
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/client-duplicates/merges'))
})

it('says when there are no duplicates', async () => {
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/client-duplicates') return { data: [] }
    if (url === '/businesses/me/client-duplicates/merges') return { data: [] }
    throw new Error(`unexpected ${url}`)
  })
  renderWithProviders(<ClientDuplicates />)
  expect(await screen.findByText('No duplicates found.')).toBeInTheDocument()
})
