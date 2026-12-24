import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import NotificationSettings from '../pages/NotificationSettings'
import Campaigns from '../pages/Campaigns'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W50: a role's "campaigns" and "settings" sections open the campaigns and notifications screens
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn() },
}))
afterEach(() => { document.body.style.overflow = '' })

const settings = {
  channel: 'email', reminder_time: '10:00', is_enabled: true, birthday_greetings_enabled: false, visit_followups_enabled: false,
  crm_visit_messages_enabled: true, review_requests_enabled: false, provider_ready: true, available_channels: ['email'],
}
const templates = {
  variables: ['name'], footer: { en: 'Sent from Xtrix' },
  templates: [{ kind: 'reminder', language: 'en', subject: 'Hi', body: 'See you', customized: false, default_subject: 'Hi', default_body: 'See you' }],
}
const mine = (role: string | null, sections: Record<string, string>) => ({ role, sections, hide_contacts: false, hide_amounts: false })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', timezone: 'Europe/Prague' },
    '/businesses/me/roles/mine': permissions,
    '/businesses/me/notification-settings': settings,
    '/businesses/me/message-templates': templates,
    '/businesses/me/notification-deliveries': { items: [], total: 0, page: 1, per_page: 20, pages: 0 },
  }))
}
const asked = (url: string) => vi.mocked(api.get).mock.calls.some(([called]) => called === url)

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 6, role: 'employee', employer_id: 9 })
})

function renderLayout() {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/app/clients']}>
      <Routes>
        <Route path="/app" element={<Layout />}>
          <Route path="clients" element={<h1>Clients screen</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
    { router: false },
  )
}

it('shows campaigns and notifications to staff whose role opens them', async () => {
  mockApi(mine('admin', { campaigns: 'edit', settings: 'view' }))
  renderLayout()
  const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
  expect(await within(nav).findByRole('link', { name: 'Campaigns' })).toBeInTheDocument()
  expect(within(nav).getByRole('link', { name: 'Notifications' })).toBeInTheDocument()
})

it.each([
  ['no role, even with the old services checkbox', mine(null, { settings: 'edit', campaigns: 'none' })],
  ['a role without these sections', mine('master', { settings: 'none', campaigns: 'none', visits: 'edit' })],
])('hides them for %s', async (_case, permissions) => {
  mockApi(permissions)
  renderLayout()
  const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
  await vi.waitFor(() => expect(asked('/businesses/me/roles/mine')).toBe(true))
  expect(within(nav).queryByRole('link', { name: 'Campaigns' })).not.toBeInTheDocument()
  expect(within(nav).queryByRole('link', { name: 'Notifications' })).not.toBeInTheDocument()
})

it('lets settings "view" read the settings without saving, and skips what campaigns closes', async () => {
  mockApi(mine('custom:3', { settings: 'view', campaigns: 'none' }))
  renderWithProviders(<NotificationSettings />)
  expect(await screen.findByLabelText(/birthday greetings/i)).toBeDisabled()
  expect(screen.getByRole('button', { name: /^save$/i })).toBeDisabled()
  expect(screen.queryByRole('button', { name: /run test/i })).not.toBeInTheDocument()
  expect(asked('/businesses/me/message-templates')).toBe(false)
  expect(asked('/businesses/me/notification-deliveries')).toBe(false)
})

it('lets campaigns "view" read message texts and the delivery log without the settings', async () => {
  mockApi(mine('readonly', { settings: 'none', campaigns: 'view' }))
  renderWithProviders(<NotificationSettings />)
  expect(await screen.findByText('Message texts')).toBeInTheDocument()
  expect(await screen.findByText('Delivery log')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Save text' })).not.toBeInTheDocument()
  expect(asked('/businesses/me/notification-settings')).toBe(false)
  expect(screen.queryByLabelText(/birthday greetings/i)).not.toBeInTheDocument()
})

it('tells staff without such a role they have no access', async () => {
  mockApi(mine(null, { settings: 'edit', campaigns: 'none' }))
  renderWithProviders(<NotificationSettings />)
  expect(await screen.findByText('You do not have access to notification settings.')).toBeInTheDocument()
  expect(asked('/businesses/me/notification-settings')).toBe(false)
})

it('lets campaigns "view" read a campaign but not create, confirm or edit', async () => {
  const draft = { id: 1, business_id: 1, name: 'Win back', subject: 'We miss you', body: 'Hello', segment_kind: 'no_visits',
    inactive_days: 60, scheduled_at: null, status: 'draft', audience_hash: null, content_hash: null, recipient_count: 0,
    queued_count: 0, confirmed_at: null, confirmed_by: null, created_by: 1, created_at: '2026-10-01T10:00:00Z', updated_at: '2026-10-01T10:00:00Z' }
  const preview = { campaign_id: 1, status: 'draft', audience_source: 'draft', audience_hash: 'a', content_hash: 'c', recipient_count: 1,
    limit: 500, over_limit: false, recipients: [{ client_id: 1, name: 'Anna', email: '***', last_visit_at: null }], provider_ready: true,
    requires_confirmation: true, send_ready: false, excluded_after_confirmation: 0, segment_count: 1, excluded_count: 0, channel: 'email',
    estimated_cost: '0', subject: 'We miss you', body: 'Hello' }
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
    '/businesses/me/roles/mine': mine('readonly', { campaigns: 'view' }),
    '/businesses/me/campaigns': { items: [draft], page: 1, pages: 1, per_page: 20, total: 1 },
    '/businesses/me/campaigns/1': draft,
    '/businesses/me/campaigns/1/preview': preview,
    '/businesses/me/client-segments/builtin': [],
    '/businesses/me/client-segments': [],
  }))
  renderWithProviders(<Campaigns />)
  expect(await screen.findByText('Anna')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'New campaign' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^confirm/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /^edit/i })).not.toBeInTheDocument()
})
