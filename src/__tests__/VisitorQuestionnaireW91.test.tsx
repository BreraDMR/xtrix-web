import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitorVisit from '../pages/visitor/VisitorVisit'
import { resetStores } from '../test/render'
import { error, mockVisitorApi, renderVisitor, resetVisitor, signInVisitor } from '../test/visitor'
import type { Schema } from '../api/types'

// W91: the form before the visit in the web visitor cabinet, as in the app (W45)
const visit: Schema<'VisitorHistoryVisit'> = {
  id: 812, business_id: 3, start: '2030-11-20T09:00:00Z', end: '2030-11-20T10:00:00Z', status: 'planned', confirmed_at: null,
  service_name: 'Haircut', staff_name: 'Eva', price: null, items: [],
  business: { name: 'Salon Anna', address: null, phone: null, email: null, timezone: 'Europe/Prague', cancel_window_hours: 24 },
}
const assign = vi.fn()
const open = (routes: Parameters<typeof mockVisitorApi>[0]) => {
  const api = mockVisitorApi({
    'GET /visitor/visits/812': { status: 200, data: visit },
    'GET /visitor/visits/812/actions': { status: 200, data: { confirm: { allowed: false, reason: null }, cancel: { allowed: false, reason: null }, reschedule: { allowed: false, reason: null } } },
    ...routes,
  })
  renderVisitor({ '/visitor/visits/:visitId': <VisitorVisit /> }, '/visitor/visits/812')
  return api
}

beforeEach(() => { resetStores(); resetVisitor(); signInVisitor(); assign.mockReset(); vi.stubGlobal('location', { ...window.location, assign }) })
afterEach(() => { vi.unstubAllGlobals() })

it('opens the form through a fresh link in the same tab', async () => {
  const { calls } = open({
    'GET /visitor/visits/812/questionnaire': { status: 200, data: { available: true, submitted: false } },
    'POST /visitor/visits/812/questionnaire-link': { status: 200, data: { url: 'https://xtrix.test/questionnaire#token=abc', expires_at: '2030-11-20T09:00:00Z' } },
  })
  expect(await screen.findByRole('heading', { name: 'Form before the visit' })).toBeInTheDocument()
  expect(screen.getByText('The salon asks you to fill in a short form before your visit.')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Fill in the form' }))
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://xtrix.test/questionnaire#token=abc'))
  expect(calls.filter(call => call.method === 'post' && call.url?.endsWith('/questionnaire-link'))).toHaveLength(1)
})

it('says the form is sent and offers no button', async () => {
  open({ 'GET /visitor/visits/812/questionnaire': { status: 200, data: { available: false, submitted: true } } })
  expect(await screen.findByText('The form for this visit has been sent.')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Fill in the form' })).not.toBeInTheDocument()
})

it('shows nothing when there is no form or it fails to load, the visit stays', async () => {
  open({ 'GET /visitor/visits/812/questionnaire': { status: 200, data: { available: false, submitted: false } } })
  expect(await screen.findByRole('heading', { level: 1, name: 'Salon Anna' })).toBeInTheDocument()
  await waitFor(() => expect(screen.queryByRole('heading', { name: 'Form before the visit' })).not.toBeInTheDocument())
})

it('keeps the visit when the form check fails', async () => {
  const { calls } = open({ 'GET /visitor/visits/812/questionnaire': error(500, 'Oops') })
  expect(await screen.findByRole('heading', { level: 1, name: 'Salon Anna' })).toBeInTheDocument()
  await waitFor(() => expect(calls.some(call => call.url?.endsWith('/questionnaire'))).toBe(true))
  expect(screen.queryByRole('heading', { name: 'Form before the visit' })).not.toBeInTheDocument()
  expect(screen.queryByText('Oops')).not.toBeInTheDocument()
})

it('says when the link could not be made and lets the visitor try again', async () => {
  let attempts = 0
  open({
    'GET /visitor/visits/812/questionnaire': { status: 200, data: { available: true, submitted: false } },
    'POST /visitor/visits/812/questionnaire-link': () => (++attempts === 1 ? error(500, 'Oops')
      : { status: 200, data: { url: 'https://xtrix.test/questionnaire#token=def', expires_at: '2030-11-20T09:00:00Z' } }),
  })
  await userEvent.click(await screen.findByRole('button', { name: 'Fill in the form' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('The form could not be opened. Try again.')
  await userEvent.click(screen.getByRole('button', { name: 'Fill in the form' }))
  await waitFor(() => expect(assign).toHaveBeenCalledWith('https://xtrix.test/questionnaire#token=def'))
})

it('drops the button when the form was sent meanwhile', async () => {
  let checks = 0
  open({
    'GET /visitor/visits/812/questionnaire': () => ({ status: 200, data: ++checks === 1 ? { available: true, submitted: false } : { available: false, submitted: true } }),
    'POST /visitor/visits/812/questionnaire-link': error(409, 'Already sent', { code: 'questionnaire_already_submitted' }),
  })
  await userEvent.click(await screen.findByRole('button', { name: 'Fill in the form' }))
  expect(await screen.findByText('The form for this visit has been sent.')).toBeInTheDocument()
  expect(assign).not.toHaveBeenCalled()
})
