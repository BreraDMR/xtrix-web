import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import api from '../api/client'
import Waitlist from '../pages/Waitlist'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'
import { useLocaleStore } from '../store/localeStore'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

// what /businesses/me/notification-settings answers; null = 403 (staff)
let settings: { is_enabled: boolean; provider_ready: boolean } | null

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
  settings = { is_enabled: false, provider_ready: true }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/notification-settings') {
      if (!settings) throw apiError(403, 'Forbidden')
      return { data: { channel: 'email', available_channels: ['email'], reminder_time: '18:00', ...settings } }
    }
    if (url === '/waitlist' || url === '/services/') return { data: { items: [], total: 0, page: 1, per_page: 100, pages: 0 } }
    throw apiError(404, `unexpected ${url}`)
  })
})

const asked = () => vi.mocked(api.get).mock.calls.some(([url]) => url === '/businesses/me/notification-settings')

it('warns that no offers go out while the salon notifications are off', async () => {
  renderWithProviders(<Waitlist />)
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent('Notifications are off')
  expect(screen.getByRole('link', { name: 'Turn on notifications' })).toHaveAttribute('href', '/app/notifications')
})

it('warns as well when the channel is not ready', async () => {
  settings = { is_enabled: true, provider_ready: false }
  renderWithProviders(<Waitlist />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Notifications are off')
})

it('says it in Czech', async () => {
  useLocaleStore.setState({ locale: 'cs' })
  renderWithProviders(<Waitlist />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Upozornění jsou vypnutá')
})

it.each([
  ['notifications on', { is_enabled: true, provider_ready: true }],
  ['settings unreadable', null],
] as const)('stays quiet with %s', async (_name, value) => {
  settings = value
  renderWithProviders(<Waitlist />)
  await waitFor(() => expect(asked()).toBe(true))
  await new Promise((resolve) => setTimeout(resolve, 20))
  expect(screen.queryByText(/Notifications are off/)).not.toBeInTheDocument()
})
