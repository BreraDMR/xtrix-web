import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Schedule from '../pages/Schedule'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W59: "settings: edit" in a role lets a staff member keep the booking and no-show rules
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

const mine = (role: string | null, settings: string) =>
  ({ role, sections: { settings, visits: 'view' }, hide_contacts: false, hide_amounts: false })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', timezone: 'Europe/Prague', booking_horizon_days: 60,
      booking_lead_time_minutes: 60, cancel_window_hours: 24, late_cancel_window_hours: 24, noshow_rule_enabled: false,
      noshow_rule_threshold: 3, noshow_rule_period_months: 12, noshow_rule_tag: 'no-show', noshow_rule_block_online: false },
    '/businesses/me/roles/mine': permissions,
    '/employees/': [],
    '/schedules/work': [],
    '/services/': [],
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'specialist', employer_id: 1, full_name: 'Desk Admin' })
})

async function openRules() {
  renderWithProviders(<Schedule />)
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  await userEvent.click(await screen.findByRole('tab', { name: 'Booking rules' }))
}

it('lets settings "edit" save the booking rules and the no-show rule', async () => {
  mockApi(mine('admin', 'edit'))
  vi.mocked(api.put).mockResolvedValue({ data: {} })
  await openRules()
  await userEvent.click(await screen.findByRole('button', { name: 'Save rules' }))
  await vi.waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/1', expect.objectContaining({ cancel_window_hours: 24 })))
  expect(screen.queryByText('Only the business owner can change these rules.')).not.toBeInTheDocument()
})

it.each([['custom:3', 'view'], [null, 'edit'], ['master', 'none']])(
  'keeps the rules read-only for role %s with settings %s', async (role, settings) => {
    mockApi(mine(role, settings))
    await openRules()
    expect(await screen.findByText('Only the business owner can change these rules.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Save rules' })).not.toBeInTheDocument()
  })
