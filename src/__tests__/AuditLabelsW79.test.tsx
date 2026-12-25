import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'

import api from '../api/client'
import { ACTION_KEYS } from '../components/audit/useAuditText'
import AuditLog from '../pages/AuditLog'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }))

// W79 (AUDIT review 20.11, leftover 3): event types the api added later — tips, client
// erasure, co-owners — showed up in the journal as raw codes. This list mirrors EVENT_CATALOG
// in api app/api/core/audit_service.py; a new event there belongs here and in useAuditText.
const API_EVENT_CATALOG = [
  'visit.repriced', 'visit.price_corrected', 'visit.settlement_entry_recorded', 'visit.tip_changed',
  'visit.created', 'visit.updated', 'visit.moved', 'visit.cancelled', 'visit.deleted', 'visit.restored',
  'visit.no_show', 'visit.no_show_reverted', 'client.no_show_rule_applied', 'client.online_booking_blocked',
  'client.online_booking_unblocked', 'client.deposit_required', 'client.deposit_unrequired', 'payment.paid', 'payment.failed', 'payment.refunded',
  'questionnaire.submitted', 'client.updated', 'client.erased', 'business.legacy_visit_currency_confirmed',
  'business.owner_added', 'business.owner_removed', 'business.super_owner_changed',
]

const BUSINESS = { id: 1, name: 'Alpha Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague' }

function event(id: number, action: string, entity_type: string, changes: Record<string, unknown>) {
  return {
    id, action, entity_type, entity_id: 40 + id, actor_user_id: 7, actor_name: 'Olga Owner',
    actor_role: 'business_owner', request_id: `req-${id}`, changes, created_at: '2026-10-20T10:00:00Z',
  }
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 7, role: 'business_owner', full_name: 'Olga Owner' })
})

it('has a label for every event the api writes', () => {
  expect(API_EVENT_CATALOG.filter((action) => !ACTION_KEYS[action])).toEqual([])
})

it('names tips, client erasure and co-owner changes and their fields', async () => {
  const items = [
    event(1, 'visit.tip_changed', 'visit', { tip_amount: '5.00', currency: 'EUR' }),
    event(2, 'client.erased', 'client', { anonymised: true, files: 2 }),
    event(3, 'business.owner_added', 'business', { owner_user_id: 12 }),
    event(4, 'business.owner_removed', 'business', { owner_user_id: 12 }),
    event(5, 'business.super_owner_changed', 'business', { owner_user_id: 12, previous_owner_user_id: 7 }),
    event(6, 'client.updated', 'client', { fields: ['contacts', 'full_name'] }),
  ]
  vi.mocked(api.get).mockImplementation(
    routes({ '/businesses/me': BUSINESS, '/businesses/me/audit': { items, page: 1, pages: 1, per_page: 20, total: 6 } }) as never,
  )
  renderWithProviders(<AuditLog />)

  const table = await screen.findByRole('table')
  expect(within(table).getByText('Tip changed')).toBeInTheDocument()
  expect(within(table).getByText('Client data erased')).toBeInTheDocument()
  expect(within(table).getByText('Co-owner added')).toBeInTheDocument()
  expect(within(table).getByText('Co-owner removed')).toBeInTheDocument()
  expect(within(table).getByText('Main owner changed')).toBeInTheDocument()
  expect(within(table).getByText(/Tip: 5.00/)).toBeInTheDocument()
  expect(within(table).getByText(/Anonymised: ✓ · Files removed: 2/)).toBeInTheDocument()
  expect(within(table).getByText(/Owner: #12 · Previous owner: Olga Owner/)).toBeInTheDocument()
  expect(within(table).getByText(/Changed: Contacts, Name/)).toBeInTheDocument()
  const text = table.textContent ?? ''
  for (const raw of ['tip_', 'visit.', 'client.', 'business.', 'owner_', 'anonymised', 'contacts']) {
    expect(text).not.toContain(raw)
  }
})

it('offers the new events in the filter by the same rights', async () => {
  vi.mocked(api.get).mockImplementation(
    routes({ '/businesses/me': BUSINESS, '/businesses/me/audit': { items: [], page: 1, pages: 1, per_page: 20, total: 0 } }) as never,
  )
  const view = renderWithProviders(<AuditLog />)
  const owner = within((await screen.findByRole('heading', { name: 'Filters' })).closest('form') as HTMLElement)
  for (const name of ['Tip changed', 'Client data erased', 'Co-owner added', 'Co-owner removed', 'Main owner changed']) {
    expect(owner.getByRole('option', { name })).toBeInTheDocument()
  }
  view.unmount()

  signIn({ id: 9, role: 'specialist', employer_id: 7, full_name: 'Staff Member' })
  renderWithProviders(<AuditLog />)
  const staff = within((await screen.findByRole('heading', { name: 'Filters' })).closest('form') as HTMLElement)
  // a tip is money: it follows the finance rights like the other amounts
  expect(staff.queryByRole('option', { name: 'Tip changed' })).not.toBeInTheDocument()
  expect(staff.getByRole('option', { name: 'Client data erased' })).toBeInTheDocument()
})
