import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { NotificationSettingsOut } from '../api/types'
import NotificationSettings from '../pages/NotificationSettings'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// R18: up to three reminders, each N hours before the visit; empty keeps the one the day before.
const base: NotificationSettingsOut = {
  channel: 'email', reminder_time: '10:00', reminder_hours_before: null, is_enabled: true,
  birthday_greetings_enabled: false, visit_followups_enabled: false, crm_visit_messages_enabled: true,
  review_requests_enabled: false, provider_ready: true, available_channels: ['email'],
}

function mockApi(data: NotificationSettingsOut) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me/notification-settings': data,
    '/businesses/me': { id: 1, name: 'Alpha', timezone: 'Europe/Prague' },
    '/businesses/me/notification-deliveries': { items: [], total: 0, page: 1, per_page: 20, pages: 0 },
  }))
  vi.mocked(api.put).mockResolvedValue({ data })
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
})

it('saves reminders N hours before the visit', async () => {
  mockApi(base)
  renderWithProviders(<NotificationSettings />)
  await userEvent.type(await screen.findByLabelText('Reminders, hours before the visit'), '24, 2')
  await userEvent.click(screen.getByRole('button', { name: /^save$/i }))
  await waitFor(() => expect(api.put).toHaveBeenCalled())
  expect(vi.mocked(api.put).mock.calls[0][1]).toMatchObject({ reminder_hours_before: [24, 2] })
})

it('clearing the hours goes back to the day before', async () => {
  mockApi({ ...base, reminder_hours_before: [24, 2] })
  renderWithProviders(<NotificationSettings />)
  const field = await screen.findByLabelText('Reminders, hours before the visit')
  await waitFor(() => expect(field).toHaveValue('24, 2'))
  await userEvent.clear(field)
  await userEvent.click(screen.getByRole('button', { name: /^save$/i }))
  await waitFor(() => expect(api.put).toHaveBeenCalled())
  expect(vi.mocked(api.put).mock.calls[0][1]).toMatchObject({ reminder_hours_before: null })
})

it('refuses hours it cannot send', async () => {
  mockApi(base)
  renderWithProviders(<NotificationSettings />)
  await userEvent.type(await screen.findByLabelText('Reminders, hours before the visit'), '0, 200')
  expect(screen.getByText('Up to three different numbers from 1 to 168')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /^save$/i })).toBeDisabled()
})
