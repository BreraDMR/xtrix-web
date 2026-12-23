import { beforeEach, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitorWallet from '../pages/visitor/VisitorWallet'
import { RequireVisitor } from '../components/visitor/VisitorUi'
import { resetStores } from '../test/render'
import { error, mockVisitorApi, renderVisitor, resetVisitor, signInVisitor } from '../test/visitor'

// W87: the app has a wallet screen (GET /visitor/wallet); the web cabinet now has the same page
const routes = { '/visitor/wallet': <RequireVisitor><VisitorWallet /></RequireVisitor> }
const certificate = {
  id: 1, code_last4: '7Q2X', currency: 'CZK', expires_at: '2027-06-30T00:00:00Z', face_value: 1000, issued_at: '2026-12-01T10:00:00Z',
  kind: 'money', money_balance: 400, offer_name: 'Gift 1000', recipient_name: null, role: 'recipient', status: 'active',
  visits_remaining: 0, visits_total: 0,
}
const wallet = { salons: [
  { business_id: 3, business_name: 'Salon Krása', points: 120, cashback_balances: [{ currency: 'CZK', amount: 55.5 }, { currency: 'EUR', amount: 0 }],
    level_name: 'Gold', certificates: [
      certificate,
      { ...certificate, id: 2, kind: 'package', offer_name: '5 massages', visits_remaining: 2, visits_total: 5, role: 'buyer', recipient_name: 'Eva' },
    ] },
  { business_id: 4, business_name: 'Nails Praha', points: 0, cashback_balances: [], level_name: null, certificates: [] },
] }

beforeEach(() => { resetStores(); resetVisitor(); signInVisitor() })

it('shows points, cashback, level and certificates by salon', async () => {
  mockVisitorApi({ 'GET /visitor/wallet': { status: 200, data: wallet } })
  renderVisitor(routes, '/visitor/wallet')

  const krasa = await screen.findByRole('region', { name: 'Salon Krása' })
  expect(within(krasa).getByText('Points: 120')).toBeInTheDocument()
  expect(within(krasa).getByText('Cashback: 55.50 Kč')).toBeInTheDocument()
  // a zero balance in another currency is left out
  expect(within(krasa).queryByText(/€/)).not.toBeInTheDocument()
  expect(within(krasa).getByText('Level: Gold')).toBeInTheDocument()
  expect(within(krasa).getByText('Gift 1000')).toBeInTheDocument()
  expect(within(krasa).getByText('400.00 Kč of 1000.00 Kč')).toBeInTheDocument()
  expect(within(krasa).getByText('2 of 5 visits')).toBeInTheDocument()
  expect(within(krasa).getByText('Bought as a gift for Eva')).toBeInTheDocument()
  expect(within(krasa).getAllByText('Code ending …7Q2X')).toHaveLength(2)
  expect(within(krasa).getAllByText(/^Active · Valid until /)).toHaveLength(2)
  // a salon with nothing in it says so
  expect(within(screen.getByRole('region', { name: 'Nails Praha' })).getByText('No points or certificates yet.')).toBeInTheDocument()
  // the cabinet menu leads here
  expect(screen.getByRole('link', { name: /Points and certificates/ })).toHaveAttribute('href', '/visitor/wallet')
})

it('says when there is nothing yet', async () => {
  mockVisitorApi({ 'GET /visitor/wallet': { status: 200, data: { salons: [] } } })
  renderVisitor(routes, '/visitor/wallet')
  expect(await screen.findByText('No points or certificates yet.')).toBeInTheDocument()
})

it('offers a retry when the wallet cannot be loaded', async () => {
  let fail = true
  mockVisitorApi({ 'GET /visitor/wallet': () => (fail ? error(500, 'Server error') : { status: 200, data: { salons: [] } }) })
  renderVisitor(routes, '/visitor/wallet')
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  fail = false
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('No points or certificates yet.')).toBeInTheDocument()
})
