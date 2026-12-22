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
    expect(screen.getByText('Салон сейчас не принимает запись здесь. Свяжитесь с салоном напрямую.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Повторить' })).not.toBeInTheDocument()
  })
})
