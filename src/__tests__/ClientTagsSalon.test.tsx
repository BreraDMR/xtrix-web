import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientTagsCard from '../components/business/ClientTagsCard'
import ClientTags from '../components/clients/ClientTags'
import Clients from '../pages/Clients'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn() } }))

let tags: Schema<'ClientTagOut'>[]
const page = { items: [{ id: 1, full_name: 'Jana Nova' }, { id: 2, full_name: 'Olga Kral' }, { id: 3, full_name: 'Eva Mala' }],
  page: 1, per_page: 20, total: 3, pages: 1 }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  tags = [{ name: 'morning', color: null, clients: 1 }, { name: 'VIP', color: 'amber', clients: 2 }]
  vi.mocked(api.get).mockImplementation((url, config) => {
    if (url === '/businesses/me/client-tags') return Promise.resolve({ data: tags })
    if (url === '/businesses/me/client-fields') return Promise.resolve({ data: [] })
    if (url === '/clients/') return Promise.resolve({ data: page })
    if (url === '/clients/1/profile') {
      return Promise.resolve({ data: { client_id: 1, tags: ['vip', 'morning'], preferences: null,
        online_booking_blocked: false, online_booking_blocked_at: null } })
    }
    return routes({})(url, config)
  })
})

it('filters the client list by a tag', async () => {
  renderWithProviders(<Clients />)
  await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Tag' }), 'VIP')
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/clients/', expect.objectContaining({
    params: expect.objectContaining({ tag: 'VIP' }) })))
})

it('adds and removes a tag on the selected clients', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { changed: 2 } })
  renderWithProviders(<Clients />)
  await userEvent.click(await screen.findByRole('checkbox', { name: 'Select: Jana Nova' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Select: Olga Kral' }))
  const bar = screen.getByRole('group', { name: /2 selected/ })
  await userEvent.type(within(bar).getByLabelText('Tag for the selected clients'), ' summer ')
  await userEvent.click(within(bar).getByRole('button', { name: 'Add tag' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-tags/apply', { client_ids: [1, 2], add: ['summer'] })
  expect(await screen.findByText('Changed 2 clients')).toBeInTheDocument()

  await userEvent.click(screen.getByRole('checkbox', { name: 'Select all on this page' }))
  await userEvent.type(screen.getByLabelText('Tag for the selected clients'), 'old')
  await userEvent.click(screen.getByRole('button', { name: 'Remove tag' }))
  expect(api.post).toHaveBeenLastCalledWith('/businesses/me/client-tags/apply',
    { client_ids: [1, 2, 3], remove: ['old'] })
})

it('lets the owner colour, rename and remove the salon tags', async () => {
  vi.mocked(api.put).mockImplementation(async (_url, body) => {
    const { name, color } = body as Schema<'ClientTagColorIn'>
    tags = tags.map((tag) => (tag.name.toLowerCase() === name.toLowerCase() ? { ...tag, color } : tag))
    return { data: tags.find((tag) => tag.name.toLowerCase() === name.toLowerCase()) }
  })
  vi.mocked(api.post).mockResolvedValue({ data: { changed: 1 } })
  renderWithProviders(<ClientTagsCard />)
  const vip = (await screen.findByText('VIP')).closest('li')!
  expect(within(vip).getByText('2 clients')).toBeInTheDocument()
  await userEvent.selectOptions(within(vip).getByRole('combobox', { name: 'Colour: VIP' }), 'green')
  expect(api.put).toHaveBeenCalledWith('/businesses/me/client-tags', { name: 'VIP', color: 'green' })
  await userEvent.selectOptions(within(vip).getByRole('combobox', { name: 'Colour: VIP' }), '')
  expect(api.put).toHaveBeenLastCalledWith('/businesses/me/client-tags', { name: 'VIP', color: null })

  const morning = screen.getByText('morning').closest('li')!
  await userEvent.click(within(morning).getByRole('button', { name: 'Rename: morning' }))
  const input = within(morning).getByRole('textbox', { name: 'New name: morning' })
  await userEvent.clear(input)
  await userEvent.type(input, 'Morning person{Enter}')
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-tags/rename', { name: 'morning', new_name: 'Morning person' })

  await userEvent.click(within(screen.getByText('VIP').closest('li')!).getByRole('button', { name: 'Remove: VIP' }))
  expect(api.post).not.toHaveBeenCalledWith('/businesses/me/client-tags/remove', expect.anything())
  await userEvent.click(screen.getByRole('button', { name: 'Remove from 2 clients' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-tags/remove', { name: 'VIP' })
})

it('shows a tag in the client card in the salon colour', async () => {
  renderWithProviders(<ClientTags clientId={1} />)
  const list = await screen.findByRole('list', { name: 'Tags' })
  const vip = await within(list).findByText('vip')
  await waitFor(() => expect(vip.closest('li')).toHaveAttribute('data-color', 'amber'))
  expect(within(list).getByText('morning').closest('li')).not.toHaveAttribute('data-color')
})
