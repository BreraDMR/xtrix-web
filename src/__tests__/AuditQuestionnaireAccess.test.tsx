import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'

import api from '../api/client'
import AuditLog from '../pages/AuditLog'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), patch: vi.fn() } }))

const BUSINESS = { id: 1, name: 'Alpha Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague' }
const base = {
  entity_type: 'questionnaire', entity_id: 4, actor_user_id: 7, actor_name: 'Mia Master',
  actor_role: 'specialist', request_id: null, created_at: '2026-12-22T10:00:00Z',
}

describe('questionnaire access in the action log', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
  })

  it('names who opened answers and downloaded files', async () => {
    const items = [
      { ...base, id: 1, action: 'questionnaire.viewed', changes: { visit_id: 11 } },
      { ...base, id: 2, action: 'questionnaire.downloaded', changes: { visit_id: 11, file: 'pdf' } },
      { ...base, id: 3, action: 'questionnaire.downloaded', changes: { visit_id: 11, file: 'attachment', attachment_id: 5 } },
    ]
    vi.mocked(api.get).mockImplementation(routes({
      '/businesses/me': BUSINESS,
      '/businesses/me/audit': { items, page: 1, pages: 1, per_page: 20, total: items.length },
    }) as never)
    renderWithProviders(<AuditLog />)

    const table = await screen.findByRole('table')
    expect(within(table).getByText('Questionnaire answers opened')).toBeInTheDocument()
    expect(within(table).getAllByText('Questionnaire file downloaded')).toHaveLength(2)
    expect(within(table).getByText(/File: PDF of the answers/)).toBeInTheDocument()
    expect(within(table).getByText(/File: Attached file/)).toBeInTheDocument()
    expect(within(table).getAllByText(/Visit: #11/)).toHaveLength(3)
    const action = screen.getByLabelText('Action')
    expect(within(action).getByRole('option', { name: 'Questionnaire answers opened' })).toBeInTheDocument()
  })
})
