import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import Settings from '../pages/Settings'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const preferences = {
  id: 1, user_id: 2, language: 'en', theme: 'light', email_notifications: true,
  push_notifications: false, auto_save_enabled: false, auto_save_interval: 30,
}
const business = { id: 1, name: 'Salon', currency: 'CZK', timezone: 'Europe/Prague' }
const payroll = { materials_mode: 'none', tips_enabled: false, tips_share: 0 }
const everything = {
  '/user-preferences/me': preferences, '/businesses/me': business, '/businesses/me/payroll-settings': payroll,
  '/users/me/calendar-feed': { active: false, created_at: null },
}

// the menu next to the settings cards: a card that is on the page has its link there
describe('settings menu', () => {
  beforeEach(() => { vi.clearAllMocks(); resetStores() })

  it('leads an owner to the payroll and phone calendar cards', async () => {
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes(everything))
    const { container } = renderWithProviders(<Settings />)
    await screen.findByRole('heading', { name: 'Payroll' })
    await screen.findByRole('heading', { name: 'Calendar on your phone' })
    const menu = within(screen.getByRole('navigation', { name: 'Settings' }))
    expect(await menu.findByRole('link', { name: 'Payroll' })).toHaveAttribute('href', '#settings-payroll')
    expect(await menu.findByRole('link', { name: 'Calendar on your phone' })).toHaveAttribute('href', '#settings-calendar')
    expect(container.querySelector('#settings-payroll')).toBeInTheDocument()
    expect(container.querySelector('#settings-calendar')).toBeInTheDocument()
  })

  it('has no payroll link for someone without the payroll card', async () => {
    signIn({ id: 2, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(routes(everything))
    renderWithProviders(<Settings />)
    const menu = within(await screen.findByRole('navigation', { name: 'Settings' }))
    await menu.findByRole('link', { name: 'Calendar on your phone' })
    expect(menu.queryByRole('link', { name: 'Payroll' })).not.toBeInTheDocument()
  })
})
