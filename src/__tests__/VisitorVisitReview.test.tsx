import { beforeEach, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitorVisit from '../pages/visitor/VisitorVisit'
import { resetStores } from '../test/render'
import { error, mockVisitorApi, renderVisitor, resetVisitor, signInVisitor, type Reply } from '../test/visitor'
import type { Schema } from '../api/types'

// W46: the visitor rates a completed visit in the cabinet, not only behind the email link.
const visit: Schema<'VisitorHistoryVisit'> = {
  id: 812, business_id: 3, start: '2026-11-20T09:00:00Z', end: '2026-11-20T10:00:00Z', status: 'completed', confirmed_at: null,
  service_name: 'Haircut', staff_name: 'Eva', price: { amount: '650.00', currency: 'CZK' }, items: [],
  business: { name: 'Salon Anna', address: null, phone: null, email: null, timezone: 'Europe/Prague', cancel_window_hours: 24 },
}
const GOOGLE = 'https://g.page/r/anna/review'
const review = (overrides: Partial<Schema<'VisitorReviewOut'>> = {}): Reply => ({ status: 200, data: {
  available: true, rating: null, comment: null, google_review_url: GOOGLE, ...overrides } })
const noActions: Reply = { status: 200, data: {
  confirm: { allowed: false, reason: 'booking_confirm_completed' }, cancel: { allowed: false, reason: 'booking_cancel_completed' },
  reschedule: { allowed: false, reason: 'booking_reschedule_completed' } } }

const open = (routes: Parameters<typeof mockVisitorApi>[0], shown = visit) => {
  const api = mockVisitorApi({ 'GET /visitor/visits/812': { status: 200, data: shown }, 'GET /visitor/visits/812/actions': noActions, ...routes })
  renderVisitor({ '/visitor/visits/:visitId': <VisitorVisit /> }, '/visitor/visits/812')
  return api
}

beforeEach(() => { resetStores(); resetVisitor(); signInVisitor() })

it('rates a completed visit with a comment and offers the salon Google link', async () => {
  const { calls } = open({
    'GET /visitor/visits/812/review': review(),
    'PUT /visitor/visits/812/review': review({ rating: 4, comment: 'Nice' }),
  })
  const card = await screen.findByRole('region', { name: 'Rate your visit' })
  expect(within(card).getByRole('link', { name: 'Leave a review on Google' })).toHaveAttribute('href', GOOGLE)
  expect(within(card).getByRole('button', { name: 'Send' })).toBeDisabled()
  await userEvent.click(within(card).getByRole('radio', { name: '4' }))
  await userEvent.type(within(card).getByLabelText('Comment (optional)'), ' Nice ')
  await userEvent.click(within(card).getByRole('button', { name: 'Send' }))
  expect(await within(card).findByText('Thank you for your rating!')).toBeInTheDocument()
  expect(JSON.parse(String(calls.find(call => call.method === 'put')?.data))).toEqual({ rating: 4, comment: 'Nice' })
  expect(within(card).getByRole('radio', { name: '4' })).toBeChecked()
})

it('shows the rating given and lets the visitor change it while it is open', async () => {
  open({ 'GET /visitor/visits/812/review': review({ rating: 2, comment: 'Late' }) })
  const card = await screen.findByRole('region', { name: 'Rate your visit' })
  expect(within(card).getByRole('radio', { name: '2' })).toBeChecked()
  expect(within(card).getByLabelText('Comment (optional)')).toHaveValue('Late')
  expect(within(card).getByRole('button', { name: 'Send' })).toBeEnabled()
})

it('shows a past rating read-only once the visit can no longer be rated', async () => {
  open({ 'GET /visitor/visits/812/review': review({ available: false, rating: 5, comment: 'Great', google_review_url: null }) })
  const card = await screen.findByRole('region', { name: 'Your rating' })
  expect(within(card).getByText('5/5')).toBeInTheDocument()
  expect(within(card).getByText('Great')).toBeInTheDocument()
  expect(within(card).queryByRole('button')).not.toBeInTheDocument()
})

it('shows nothing when the salon does not collect ratings', async () => {
  open({ 'GET /visitor/visits/812/review': review({ available: false, google_review_url: null }) })
  expect(await screen.findByRole('heading', { level: 1, name: 'Salon Anna' })).toBeInTheDocument()
  await screen.findByText("The visit is already over.")
  expect(screen.queryByRole('region', { name: 'Rate your visit' })).not.toBeInTheDocument()
  expect(screen.queryByRole('region', { name: 'Your rating' })).not.toBeInTheDocument()
})

it('does not ask about a visit that is not completed', async () => {
  const { calls } = open({ 'GET /visitor/visits/812/actions': { status: 200, data: { confirm: { allowed: true, reason: null }, cancel: { allowed: true, reason: null }, reschedule: { allowed: true, reason: null } } } }, { ...visit, status: 'planned', start: '2030-11-20T09:00:00Z', end: '2030-11-20T10:00:00Z' })
  expect(await screen.findByRole('heading', { level: 1, name: 'Salon Anna' })).toBeInTheDocument()
  await screen.findByRole('button', { name: 'Confirm the visit' })
  expect(calls.some(call => call.url?.endsWith('/review'))).toBe(false)
})

it('says when the rating window has just closed', async () => {
  open({
    'GET /visitor/visits/812/review': review(),
    'PUT /visitor/visits/812/review': error(409, 'This visit can no longer be rated', { code: 'visitor_review_unavailable' }),
  })
  const card = await screen.findByRole('region', { name: 'Rate your visit' })
  await userEvent.click(within(card).getByRole('radio', { name: '5' }))
  await userEvent.click(within(card).getByRole('button', { name: 'Send' }))
  expect(await within(card).findByRole('alert')).toHaveTextContent('This visit can no longer be rated')
})
