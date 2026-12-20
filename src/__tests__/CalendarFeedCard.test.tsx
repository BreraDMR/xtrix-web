import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CalendarFeedCard from '../components/settings/CalendarFeedCard'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const URL_ = 'https://api.example.com/public/calendar/abc123.ics'

describe('calendar link in the settings (H2)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
  })

  it('makes a link and shows it once, with a hint that a new one replaces it', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/calendar-feed': { active: false, created_at: null } }))
    vi.mocked(api.post).mockResolvedValue({ data: { url: URL_ } })
    renderWithProviders(<CalendarFeedCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Create calendar link' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/users/me/calendar-feed'))
    expect(await screen.findByDisplayValue(URL_)).toBeInTheDocument()
    expect(screen.getByText(/client names never go into it/i)).toBeInTheDocument()
  })

  it('turns an active link off', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/calendar-feed': { active: true, created_at: '2026-12-01T10:00:00Z' } }))
    vi.mocked(api.delete).mockResolvedValue({ data: { active: false, created_at: null } })
    renderWithProviders(<CalendarFeedCard />)
    expect(await screen.findByRole('button', { name: 'New link' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Turn off' }))
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/users/me/calendar-feed'))
  })
})
