import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import GoogleCalendarCard from '../components/settings/GoogleCalendarCard'
import GoogleCalendarReturn from '../pages/GoogleCalendarReturn'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'
import { useLocaleStore } from '../store/localeStore'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const state = (extra: Record<string, unknown> = {}) =>
  ({ available: true, connected: false, connected_at: null, status: null, last_error: null, ...extra })

describe('Google Calendar in the settings (H3)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
  })

  it('shows nothing while the server has no Google client', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/google-calendar': state({ available: false }) }))
    const { container } = renderWithProviders(<GoogleCalendarCard />)
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/users/me/google-calendar'))
    expect(container).toBeEmptyDOMElement()
  })

  it('connects: asks the api for the Google page and goes there', async () => {
    const assign = vi.fn()
    vi.stubGlobal('location', { ...window.location, assign })
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/google-calendar': state() }))
    vi.mocked(api.post).mockResolvedValue({ data: { url: 'https://accounts.google.com/o/oauth2/v2/auth?x=1' } })
    renderWithProviders(<GoogleCalendarCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Connect Google Calendar' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/users/me/google-calendar/connect'))
    expect(assign).toHaveBeenCalledWith('https://accounts.google.com/o/oauth2/v2/auth?x=1')
    vi.unstubAllGlobals()
  })

  it('shows since when it is connected and disconnects', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/google-calendar': state({ connected: true, connected_at: '2026-12-20T10:00:00Z', status: 'active' }) }))
    vi.mocked(api.delete).mockResolvedValue({ data: state() })
    renderWithProviders(<GoogleCalendarCard />)
    expect(await screen.findByText(/Connected since/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Disconnect' }))
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/users/me/google-calendar'))
  })

  it('says Google took the access back and offers to connect again', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/google-calendar': state({ connected: false, status: 'revoked', last_error: 'invalid_grant' }) }))
    renderWithProviders(<GoogleCalendarCard />)
    expect(await screen.findByText('Google took back the access. Connect the calendar again.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Connect Google Calendar' })).toBeInTheDocument()
  })

  it('speaks Czech', async () => {
    useLocaleStore.setState({ locale: 'cs' })
    vi.mocked(api.get).mockImplementation(routes({ '/users/me/google-calendar': state() }))
    renderWithProviders(<GoogleCalendarCard />)
    expect(await screen.findByRole('button', { name: 'Připojit Google Kalendář' })).toBeInTheDocument()
  })
})

function renderReturn(search: string) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[`/app/settings/google-calendar${search}`]}>
        <Routes>
          <Route path="/app/settings/google-calendar" element={<GoogleCalendarReturn />} />
          <Route path="/app/settings" element={<p>settings page</p>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('the page Google sends the master back to (H3)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
  })

  it('hands the code and the state to the api once and returns to the settings', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: state({ connected: true, connected_at: '2026-12-25T10:00:00Z', status: 'active' }) })
    renderReturn('?code=4%2Fabc&state=signed.state')
    expect(await screen.findByText('settings page')).toBeInTheDocument()
    expect(api.post).toHaveBeenCalledTimes(1)
    expect(api.post).toHaveBeenCalledWith('/users/me/google-calendar/callback', { code: '4/abc', state: 'signed.state' })
  })

  it('shows the api error and a way back when connecting failed', async () => {
    vi.mocked(api.post).mockRejectedValue(apiError(400, 'The link has expired, connect again'))
    renderReturn('?code=x&state=y')
    expect(await screen.findByRole('alert')).toHaveTextContent('The link has expired, connect again')
    expect(screen.getByRole('link', { name: 'Back to settings' })).toHaveAttribute('href', '/app/settings')
  })

  it('does not call the api when the master said no on the Google page', async () => {
    renderReturn('?error=access_denied&state=y')
    expect(await screen.findByRole('alert')).toHaveTextContent('Google Calendar was not connected.')
    expect(api.post).not.toHaveBeenCalled()
  })
})
