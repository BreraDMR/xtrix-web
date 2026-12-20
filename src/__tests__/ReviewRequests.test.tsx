import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NotificationSettings from '../pages/NotificationSettings'
import ReviewPage from '../pages/ReviewPage'
import api from '../api/client'
import type { NotificationSettingsOut, PublicReviewOut, SalonReviewOut } from '../api/types'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const GOOGLE = 'https://g.page/r/alpha/review'

const settings: NotificationSettingsOut = {
  channel: 'email', reminder_time: '10:00', is_enabled: true, birthday_greetings_enabled: false,
  visit_followups_enabled: false, crm_visit_messages_enabled: true, review_requests_enabled: false,
  google_review_url: null, provider_ready: true, available_channels: ['email'],
}

const reviews: SalonReviewOut[] = [
  { id: 1, rating: 2, comment: 'Waited 40 minutes', answered_at: '2026-12-06T10:00:00Z', client_id: 7,
    client_name: 'Jana Nova', visit_id: 3, visit_start: '2026-12-05T09:00:00Z', service_name: 'Manicure' },
]

describe('review requests in the notification settings (D9)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({
      '/businesses/me/notification-settings': settings,
      '/businesses/me': { id: 1, name: 'Alpha', timezone: 'Europe/Prague' },
      '/businesses/me/notification-deliveries': { items: [], total: 0, page: 1, per_page: 20, pages: 0 },
      '/businesses/me/reviews': reviews,
    }))
  })

  it('turns review requests on with the Google link', async () => {
    vi.mocked(api.put).mockResolvedValue({ data: { ...settings, review_requests_enabled: true, google_review_url: GOOGLE } })
    renderWithProviders(<NotificationSettings />)
    await userEvent.selectOptions(await screen.findByLabelText(/ask for a review/i), 'on')
    await userEvent.type(screen.getByLabelText(/google review link/i), GOOGLE)
    await userEvent.click(screen.getByRole('button', { name: /^save$/i }))
    await waitFor(() => expect(api.put).toHaveBeenCalled())
    expect(vi.mocked(api.put).mock.calls[0][1]).toMatchObject({ review_requests_enabled: true, google_review_url: GOOGLE })
  })

  it('lists the ratings and narrows them to the low ones', async () => {
    renderWithProviders(<NotificationSettings />)
    const card = await screen.findByRole('region', { name: /visit ratings/i })
    expect(await within(card).findByText('Waited 40 minutes')).toBeInTheDocument()
    expect(within(card).getByText(/jana nova/i)).toBeInTheDocument()
    expect(within(card).getByText('2/5')).toBeInTheDocument()
    await userEvent.click(within(card).getByLabelText(/only low ratings/i))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/reviews', { params: { low: true } }))
  })
})

describe('the client review page (D9)', () => {
  const page: PublicReviewOut = {
    business_name: 'Alpha Salon', service_name: 'Manicure', visit_time: '05.12.2026 10:00',
    google_review_url: GOOGLE, rating: null, comment: null,
  }

  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    window.history.replaceState({}, '', '/review#token=review-token-123')
    vi.mocked(api.get).mockImplementation(routes({ '/public/reviews': page }))
  })

  it('shows the Google link whatever the rating and sends the rating with the comment', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { ...page, rating: 2, comment: 'Too long' } })
    renderWithProviders(<ReviewPage />)
    expect(await screen.findByText(/alpha salon/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /google/i })).toHaveAttribute('href', GOOGLE)
    await userEvent.click(screen.getByRole('radio', { name: '2' }))
    await userEvent.type(screen.getByLabelText(/comment/i), 'Too long')
    await userEvent.click(screen.getByRole('button', { name: /send/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/public/reviews',
      { token: 'review-token-123', rating: 2, comment: 'Too long' }))
    expect(await screen.findByText(/thank you/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /google/i })).toHaveAttribute('href', GOOGLE)
  })

  it('says when the link is no longer valid', async () => {
    vi.mocked(api.get).mockImplementation(routes({}))
    renderWithProviders(<ReviewPage />)
    expect(await screen.findByText(/link is invalid or has expired/i)).toBeInTheDocument()
  })
})
