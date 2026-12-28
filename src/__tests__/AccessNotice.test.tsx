import { describe, expect, it } from 'vitest'
import { cleanup, screen } from '@testing-library/react'
import AccessNotice from '../components/subscription/AccessNotice'
import type { WorkspaceAccess } from '../hooks/useWorkspaceAccess'
import { renderWithProviders, resetStores } from '../test/render'
import { SUPPORT_EMAIL } from '../utils/support'
import { useLocaleStore } from '../store/localeStore'

const trial = { crm_mode: 'full', trial_end: '2026-10-29T20:18:49Z', read_only_until: null } as unknown as WorkspaceAccess

describe('AccessNotice', () => {
  it('shows the trial end as a date and a time without seconds', () => {
    resetStores()
    useLocaleStore.setState({ locale: 'en' })
    renderWithProviders(<AccessNotice access={trial} />)
    const expected = new Date(trial.trial_end!).toLocaleString('en', { dateStyle: 'long', timeStyle: 'short' })
    const text = screen.getByRole('status').textContent ?? ''
    expect(text).toContain(`CRM and AI are free until ${expected}`)
    expect(text).not.toMatch(/\d{1,2}:\d{2}:\d{2}/)
  })

  const ended = { ...trial, crm_mode: 'read_only', trial_end: null, read_only_until: '2026-12-26T10:00:00Z', can_manage_billing: true } as WorkspaceAccess
  const show = (access: WorkspaceAccess) => {
    cleanup()
    resetStores()
    useLocaleStore.setState({ locale: 'en' })
    renderWithProviders(<AccessNotice access={access} />)
  }

  it('sends the owner to the export while viewing lasts (W23)', () => {
    show(ended)
    expect(screen.getByRole('status')).toHaveTextContent(/viewing is available until December 26, 2026/i)
    expect(screen.getByRole('link', { name: 'Download all data' })).toHaveAttribute('href', '/app/settings#settings-leave')
  })

  it('does not offer the export to staff', () => {
    show({ ...ended, can_manage_billing: false })
    expect(screen.queryByRole('link', { name: 'Download all data' })).not.toBeInTheDocument()
  })

  it('names the unpaid invoice instead of an empty date', () => {
    show({ ...ended, read_only_until: null, reason: 'invoice_unpaid' })
    expect(screen.getByRole('status')).toHaveTextContent(/invoice is not paid/i)
    expect(screen.getByRole('status')).not.toHaveTextContent(/until ;|until \./)
  })

  it('tells the owner of a closed salon how long the data is kept and where to write', () => {
    show({ ...ended, crm_mode: 'blocked' })
    expect(screen.getByRole('status')).toHaveTextContent(/keep the salon's data for 90 days/i)
    expect(screen.getByRole('link', { name: SUPPORT_EMAIL })).toHaveAttribute('href', `mailto:${SUPPORT_EMAIL}`)
  })

  // XT-1222: while online payment is off the owner learns how to go on - write to us
  const contact = /to continue, write to us/i
  const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()
  const noCheckout = { checkout_available: false, can_manage_billing: true }

  it('tells the owner to write to us when viewing only and payment is off', () => {
    show({ ...ended, ...noCheckout })
    expect(screen.getByRole('status')).toHaveTextContent(contact)
    expect(screen.getAllByRole('link', { name: SUPPORT_EMAIL })[0]).toHaveAttribute('href', `mailto:${SUPPORT_EMAIL}`)
  })

  it('tells the owner of a closed salon to write to us when payment is off', () => {
    show({ ...ended, ...noCheckout, crm_mode: 'blocked' })
    expect(screen.getByRole('status')).toHaveTextContent(contact)
  })

  it('tells the owner to write to us in the last days of the trial only', () => {
    show({ ...trial, ...noCheckout, trial_end: inDays(2) } as WorkspaceAccess)
    expect(screen.getByRole('status')).toHaveTextContent(contact)
    show({ ...trial, ...noCheckout, trial_end: inDays(6) } as WorkspaceAccess)
    expect(screen.getByRole('status')).not.toHaveTextContent(contact)
  })

  it('keeps the usual payment when checkout is on, and staff are not asked to write', () => {
    show({ ...ended, checkout_available: true, can_manage_billing: true })
    expect(screen.getByRole('status')).not.toHaveTextContent(contact)
    show({ ...ended, ...noCheckout, can_manage_billing: false })
    expect(screen.getByRole('status')).not.toHaveTextContent(contact)
  })
})
