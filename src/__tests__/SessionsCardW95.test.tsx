import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import SessionsCard from '../components/settings/SessionsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), delete: vi.fn() } }))

// W95: a staff account ends every other session at once; this device stays signed in.
const session = (id: number, device: string, current = false) => ({
  id, device, signed_in_at: '2026-12-20T08:00:00Z', last_active_at: '2026-12-22T09:00:00Z', current,
})
const THREE = [session(11, 'Chrome on macOS', true), session(12, 'Safari on iPhone'), session(13, 'Firefox on Windows')]

beforeEach(() => { vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner', business_id: 4 }) })

it('ends all other sessions after asking and keeps this one', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: THREE })
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true)
  renderWithProviders(<SessionsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'End all other sessions' }))
  expect(confirm).toHaveBeenCalledWith('End the session on 2 other devices? This device stays signed in.')
  await waitFor(() => expect(api.delete).toHaveBeenCalledTimes(2))
  expect(api.delete).toHaveBeenCalledWith('/users/me/sessions/12')
  expect(api.delete).toHaveBeenCalledWith('/users/me/sessions/13')
  expect(api.delete).not.toHaveBeenCalledWith('/users/me/sessions/11')
  await waitFor(() => expect(api.get).toHaveBeenCalledTimes(2))
})

it('does nothing when the owner changes their mind', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: THREE })
  vi.spyOn(window, 'confirm').mockReturnValue(false)
  renderWithProviders(<SessionsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'End all other sessions' }))
  expect(api.delete).not.toHaveBeenCalled()
})

it('tells when one of them failed and refreshes the list', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: THREE })
  vi.mocked(api.delete).mockImplementation(async (url) => {
    if (url === '/users/me/sessions/12') throw new Error('boom')
    return { data: null }
  })
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  renderWithProviders(<SessionsCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'End all other sessions' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not end the session')
  expect(api.delete).toHaveBeenCalledWith('/users/me/sessions/13')
  await waitFor(() => expect(api.get).toHaveBeenCalledTimes(2))
})

it('has no bulk button with one other device or none', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: THREE.slice(0, 2) })
  renderWithProviders(<SessionsCard />)
  await screen.findByText('Safari on iPhone')
  expect(screen.queryByRole('button', { name: 'End all other sessions' })).not.toBeInTheDocument()
})
