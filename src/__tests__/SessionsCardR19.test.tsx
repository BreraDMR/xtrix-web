import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import { deviceId } from '../api/deviceId'
import SessionsCard from '../components/settings/SessionsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), delete: vi.fn() } }))

// R19: the account owner sees where they are signed in and ends a session they don't know.
const SESSIONS = [
  { id: 11, device: 'Chrome on macOS', signed_in_at: '2026-12-20T08:00:00Z', last_active_at: '2026-12-22T09:00:00Z', current: true },
  { id: 12, device: 'Safari on iPhone', signed_in_at: '2026-12-21T19:30:00Z', last_active_at: '2026-12-21T19:30:00Z', current: false },
]

beforeEach(() => { vi.clearAllMocks(); resetStores(); localStorage.clear() })

it('lists sessions, marks this device and ends another one', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  vi.mocked(api.get).mockResolvedValue({ data: SESSIONS })
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  renderWithProviders(<SessionsCard />)

  expect(await screen.findByText('Safari on iPhone')).toBeInTheDocument()
  expect(screen.getByText('This device')).toBeInTheDocument()
  // this device can't end itself here, only the others
  expect(screen.getAllByRole('button', { name: /End session/ })).toHaveLength(1)

  await userEvent.click(screen.getByRole('button', { name: 'End session: Safari on iPhone' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/users/me/sessions/12'))
  expect(api.get).toHaveBeenCalledTimes(2)
})

it('keeps one device id per browser', () => {
  const first = deviceId()
  expect(first).not.toBe('')
  expect(deviceId()).toBe(first)
})
