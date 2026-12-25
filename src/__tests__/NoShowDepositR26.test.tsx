import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import NoShowRules from '../components/schedules/NoShowRules'
import ClientAttendance from '../components/clients/ClientAttendance'
import { ACTION_KEYS } from '../components/audit/useAuditText'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'
import type { BusinessOut } from '../api/types'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

// R26: the no-show rule may ask an unreliable client for a deposit when they book online
beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  vi.mocked(api.put).mockResolvedValue({ data: {} })
})

const business = { id: 9, name: 'Salon', business_type: 'salon', currency: 'EUR', timezone: 'UTC',
  booking_horizon_days: 30, booking_lead_time_minutes: 0, late_cancel_window_hours: 24, noshow_rule_enabled: true,
  noshow_rule_threshold: 3, noshow_rule_period_months: 6, noshow_rule_tag: 'no-show', noshow_rule_block_online: false,
  noshow_rule_require_deposit: false, noshow_rule_deposit_percent: 50,
  created_at: '2026-01-01T00:00:00Z' } as BusinessOut

const attendance = { no_show_count: 3, late_cancel_count: 0, online_booking_blocked: false, rule_reached: true,
  warning: null }

describe('deposit by the no-show rule', () => {
  it('is off by default and saves the share once turned on', async () => {
    renderWithProviders(<NoShowRules business={business} canEdit />)
    expect(screen.queryByLabelText('Deposit, % of the price')).not.toBeInTheDocument()
    await userEvent.selectOptions(screen.getByLabelText('Deposit online'), 'yes')
    const percent = screen.getByLabelText('Deposit, % of the price')
    await userEvent.clear(percent)
    await userEvent.type(percent, '100')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(api.put).toHaveBeenCalledWith('/businesses/9', expect.objectContaining({
      noshow_rule_require_deposit: true, noshow_rule_deposit_percent: 100,
    }))
  })

  it('refuses a share out of range', async () => {
    renderWithProviders(<NoShowRules business={{ ...business, noshow_rule_require_deposit: true }} canEdit />)
    const percent = screen.getByLabelText('Deposit, % of the price')
    await userEvent.clear(percent)
    await userEvent.type(percent, '0')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(api.put).not.toHaveBeenCalled()
  })

  it('shows the requirement on the client card and lets staff forgive it', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/clients/1/profile': { client_id: 1, tags: [], preferences: null, online_booking_blocked: false,
        deposit_required: true, deposit_required_at: '2026-12-20T10:00:00Z' },
    }))
    renderWithProviders(<ClientAttendance clientId={1} attendance={attendance} />)
    const section = screen.getByRole('region', { name: 'Attendance' })
    expect(await within(section).findByText('Pays a deposit when booking online')).toBeInTheDocument()
    await userEvent.click(within(section).getByRole('button', { name: 'Forgive the deposit' }))
    expect(api.put).toHaveBeenCalledWith('/clients/1/profile', { deposit_required: false })
  })

  it('lets staff ask for it by hand', async () => {
    vi.mocked(api.get).mockImplementation(routes({
      '/clients/1/profile': { client_id: 1, tags: [], preferences: null, online_booking_blocked: false,
        deposit_required: false, deposit_required_at: null },
    }))
    renderWithProviders(<ClientAttendance clientId={1} attendance={attendance} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Ask for a deposit online' }))
    expect(api.put).toHaveBeenCalledWith('/clients/1/profile', { deposit_required: true })
  })

  it('names the new journal events', () => {
    expect(ACTION_KEYS['client.deposit_required']).toBeTruthy()
    expect(ACTION_KEYS['client.deposit_unrequired']).toBeTruthy()
  })
})
