import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import Campaigns from '../pages/Campaigns'
import Clients from '../pages/Clients'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() } }))

const saved = [{ id: 5, name: 'Lost blondes', filters: { segment: 'lost', tag: 'blonde' }, clients: 4,
  created_at: '2026-12-07T08:00:00Z', updated_at: '2026-12-07T08:00:00Z' }]
const builtin = [{ key: 'lost', clients: 7 }, { key: 'sleeping', clients: 3 }]
const segmentCampaign = {
  id: 1, business_id: 1, name: 'Blondes', subject: 'Hi', body: 'Hello {name}.', segment_kind: 'client_filters',
  inactive_days: 90, audience_filters: { segment: 'lost', tag: 'blonde' }, scheduled_at: null, status: 'draft',
  audience_hash: null, content_hash: null, recipient_count: 0, queued_count: 0, confirmed_at: null, confirmed_by: null,
  created_by: 1, created_at: '2026-12-07T08:00:00Z', updated_at: '2026-12-07T08:00:00Z',
}
const segmentPreview = {
  campaign_id: 1, status: 'draft', audience_source: 'draft', audience_hash: 'a', content_hash: 'c', recipient_count: 1,
  limit: 500, over_limit: false, recipients: [{ client_id: 3, name: 'Anna', email: 'a***@example.com', last_visit_at: null }],
  provider_ready: true, notifications_enabled: true, requires_confirmation: true, send_ready: false,
  excluded_after_confirmation: 0, segment_count: 4, excluded_count: 3, channel: 'email', estimated_cost: '0',
}

beforeEach(() => {
  vi.resetAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  window.history.replaceState(null, '', '/')
})

function campaignRoutes(items: unknown[]) {
  vi.mocked(api.get).mockImplementation(((url: string) => {
    if (url === '/businesses/me') return Promise.resolve({ data: { id: 1, name: 'Alpha', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague' } })
    if (url === '/businesses/me/campaigns') return Promise.resolve({ data: { items, page: 1, pages: 1, per_page: 20, total: items.length } })
    if (url === '/businesses/me/campaigns/1') return Promise.resolve({ data: segmentCampaign })
    if (url === '/businesses/me/campaigns/1/preview') return Promise.resolve({ data: segmentPreview })
    if (url === '/businesses/me/client-segments') return Promise.resolve({ data: saved })
    if (url === '/businesses/me/client-segments/builtin') return Promise.resolve({ data: builtin })
    return Promise.reject(apiError(404, `no mock for ${url}`))
  }) as never)
}

it('addresses a new campaign to a saved segment', async () => {
  campaignRoutes([])
  vi.mocked(api.post).mockResolvedValue({ data: segmentCampaign })
  renderWithProviders(<Campaigns />)
  await userEvent.click(await screen.findByRole('button', { name: 'New campaign' }))
  await userEvent.type(screen.getByLabelText(/^Campaign name/), 'Blondes')
  await userEvent.type(screen.getByLabelText(/^Email subject/), 'Hi')
  await userEvent.type(screen.getByLabelText(/^Message text/), 'Hello')
  await userEvent.selectOptions(screen.getByLabelText(/^Who gets it/), 'saved:5')
  expect(screen.queryByRole('spinbutton')).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Save draft' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/campaigns', expect.objectContaining({
    segment_kind: 'client_filters', audience_filters: { segment: 'lost', tag: 'blonde' } })))
})

it('shows who is in the segment, who gets it, who is left out and the cost', async () => {
  campaignRoutes([segmentCampaign])
  renderWithProviders(<Campaigns />)
  expect(await screen.findByText('In the segment: 4')).toBeInTheDocument()
  expect(screen.getByText('Left out without marketing consent or email: 3')).toBeInTheDocument()
  expect(screen.getByText('Cost: free (email)')).toBeInTheDocument()
  expect(screen.getByText(/Lost \(60 days\)/)).toBeInTheDocument()
})

it('tags everyone the list filters found', async () => {
  vi.mocked(api.get).mockImplementation((url, config) => {
    if (url === '/businesses/me/client-tags') return Promise.resolve({ data: [{ name: 'blonde', color: null, clients: 3 }] })
    if (url === '/businesses/me/client-fields') return Promise.resolve({ data: [] })
    if (url === '/businesses/me/client-segments') return Promise.resolve({ data: [] })
    if (url === '/businesses/me/client-segments/builtin') return Promise.resolve({ data: builtin })
    if (url === '/clients/') return Promise.resolve({ data: { items: [{ id: 1, full_name: 'Jana' }], page: 1, per_page: 20, total: 12, pages: 1 } })
    return routes({})(url, config)
  })
  vi.mocked(api.post).mockResolvedValue({ data: { changed: 12 } })
  renderWithProviders(<Clients />)
  await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Segment' }), 'lost')
  const bar = await screen.findByRole('group', { name: 'All 12 found' })
  await userEvent.type(within(bar).getByLabelText('Tag for the selected clients'), 'winback')
  await userEvent.click(within(bar).getByRole('button', { name: 'Add tag' }))
  expect(api.post).toHaveBeenCalledWith('/businesses/me/client-tags/apply', { filters: { segment: 'lost' }, add: ['winback'] })
  expect(await screen.findByText('Changed 12 clients')).toBeInTheDocument()
})
