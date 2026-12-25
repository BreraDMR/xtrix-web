import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import api from '../api/client'
import BookingPage from '../pages/booking/BookingPage'
import ManageBookingPage from '../pages/booking/ManageBooking'
import QuestionnairePage from '../pages/booking/Questionnaire'
import WaitlistOffer from '../pages/booking/WaitlistOffer'
import { GiftPurchase } from '../pages/booking/GiftPurchase'
import { useLocaleStore } from '../store/localeStore'
import { apiError, renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// A salon whose subscription ran out answers its public links with 402. The visitor must not
// get "could not load, retry" as if the network failed: the salon is just not taking bookings here.
const PAGES: [string, string, string, ReactElement][] = [
  ['booking page', '/booking/demo', '/booking/:slug', <BookingPage />],
  ['manage booking', '/manage#token=tok-A', '/manage', <ManageBookingPage />],
  ['questionnaire', '/questionnaire#token=tok-Q', '/questionnaire', <QuestionnairePage />],
  ['waitlist offer', '/waitlist/offer#token=tok-W', '/waitlist/offer', <WaitlistOffer />],
  ['gift shop', '/gift/demo', '/gift/:slug', <GiftPurchase />],
]

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  sessionStorage.clear()
  useLocaleStore.setState({ locale: 'ru' })
  vi.mocked(api.get).mockRejectedValue(apiError(402, 'Subscription required', { code: 'subscription_required' }))
})

describe('public pages of a salon without a subscription', () => {
  it.each(PAGES)('%s says online booking is paused, without a retry', async (_name, url, path, page) => {
    window.history.replaceState(null, '', url)
    renderWithProviders(<BrowserRouter><Routes><Route path={path} element={page} /></Routes></BrowserRouter>, { router: false })
    expect(await screen.findByText('Онлайн-запись сейчас недоступна')).toBeInTheDocument()
    // XT-1166: the booking link tells the guest how to cancel or move the visit
    expect(screen.getByText(path === '/manage'
      ? 'Салон сейчас не принимает изменения онлайн. Чтобы отменить или перенести визит, свяжитесь с салоном.'
      : 'Салон сейчас не принимает запись здесь. Свяжитесь с салоном напрямую.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Повторить' })).not.toBeInTheDocument()
  })
})

describe('the paused booking page keeps the salon reachable', () => {
  const salon = { name: 'Studio Lena', address: 'Vinohradská 1, Praha', phone: '+420700000001', email: 'salon@example.com' }

  it('shows the salon name and contacts the API kept with the 402', async () => {
    vi.mocked(api.get).mockRejectedValue(apiError(402, 'HTTP error occurred', { code: 'subscription_required', salon }))
    window.history.replaceState(null, '', '/booking/demo')
    renderWithProviders(<BrowserRouter><Routes><Route path="/booking/:slug" element={<BookingPage />} /></Routes></BrowserRouter>, { router: false })
    expect(await screen.findByText('Онлайн-запись сейчас недоступна')).toBeInTheDocument()
    expect(screen.getByText('Studio Lena')).toBeInTheDocument()
    expect(screen.getByText('Vinohradská 1, Praha')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '+420700000001' })).toHaveAttribute('href', 'tel:+420700000001')
    expect(screen.getByRole('link', { name: 'salon@example.com' })).toHaveAttribute('href', 'mailto:salon@example.com')
  })

  it('leaves the contacts out when the salon has none', async () => {
    vi.mocked(api.get).mockRejectedValue(apiError(402, 'HTTP error occurred', {
      code: 'subscription_required', salon: { name: 'Studio Lena', address: null, phone: null, email: null },
    }))
    window.history.replaceState(null, '', '/booking/demo')
    renderWithProviders(<BrowserRouter><Routes><Route path="/booking/:slug" element={<BookingPage />} /></Routes></BrowserRouter>, { router: false })
    expect(await screen.findByText('Studio Lena')).toBeInTheDocument()
    expect(document.querySelector('a[href^="tel:"], a[href^="mailto:"]')).toBeNull()
    expect(screen.queryByText('Контакты')).not.toBeInTheDocument()
  })
})
