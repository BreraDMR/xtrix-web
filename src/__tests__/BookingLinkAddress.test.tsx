import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, AxiosHeaders, type InternalAxiosRequestConfig } from 'axios'

import BookingLinkAddress from '../components/business/BookingLinkAddress'
import { bookingSlugPreview } from '../components/business/bookingSlug'
import api from '../api/client'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

// W77 (BK review 19.11, leftover 3 — BK-19): the api changes the public slug, the web had
// no field for it. The owner changes it here, warned that the old link stops working.

function httpError(status: number, data: unknown = {}) {
  const config = { headers: new AxiosHeaders() } as InternalAxiosRequestConfig
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', config, {}, {
    status, statusText: '', headers: {}, config, data,
  })
}

const SETTINGS = {
  slug: 'studio-nova', is_enabled: true, has_bookable_service: true, has_schedule: true,
  deposit_type: 'none', deposit_value: 0, deposit_hold_minutes: 30, payments_available: false,
}

beforeEach(() => {
  resetStores()
})

afterEach(() => {
  vi.clearAllMocks()
})

it('reduces what the owner types to the address the api will keep', () => {
  expect(bookingSlugPreview('  Salón Krása 2 ')).toBe('salon-krasa-2')
  expect(bookingSlugPreview('Студия Нова')).toBe('studiya-nova')
  expect(bookingSlugPreview('a__b--c')).toBe('a-b-c')
})

it('changes the address after a warning and hands the new settings back', async () => {
  vi.mocked(api.put).mockResolvedValue({ data: { ...SETTINGS, slug: 'salon-krasa' } })
  const onSaved = vi.fn()
  renderWithProviders(<BookingLinkAddress slug="studio-nova" onSaved={onSaved} />)

  await userEvent.click(screen.getByRole('button', { name: 'Change address' }))
  const field = screen.getByRole('textbox', { name: 'Link address' })
  expect(field).toHaveValue('studio-nova')
  expect(screen.getByText(/The old link stops working/)).toBeInTheDocument()
  // nothing changed yet, nothing to save
  expect(screen.getByRole('button', { name: 'Save address' })).toBeDisabled()

  await userEvent.clear(field)
  await userEvent.type(field, 'Salon Krása')
  expect(screen.getByText(`${window.location.origin}/booking/salon-krasa`)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Save address' }))

  expect(api.put).toHaveBeenCalledWith('/businesses/me/public-booking', { slug: 'salon-krasa' })
  expect(await screen.findByText('Address changed')).toBeInTheDocument()
  expect(onSaved).toHaveBeenCalledWith(expect.objectContaining({ slug: 'salon-krasa' }))
  expect(screen.queryByRole('textbox', { name: 'Link address' })).not.toBeInTheDocument()
})

it('stops a too short address before sending it', async () => {
  renderWithProviders(<BookingLinkAddress slug="studio-nova" onSaved={vi.fn()} />)
  await userEvent.click(screen.getByRole('button', { name: 'Change address' }))
  const field = screen.getByRole('textbox', { name: 'Link address' })
  await userEvent.clear(field)
  await userEvent.type(field, 'a-')
  expect(screen.getByText('Use 3–64 Latin letters, digits and hyphens')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Save address' })).toBeDisabled()
  expect(api.put).not.toHaveBeenCalled()
})

it('says when another salon has the address and keeps the field open', async () => {
  vi.mocked(api.put).mockRejectedValue(httpError(409, { detail: 'taken' }))
  const onSaved = vi.fn()
  renderWithProviders(<BookingLinkAddress slug="studio-nova" onSaved={onSaved} />)
  await userEvent.click(screen.getByRole('button', { name: 'Change address' }))
  const field = screen.getByRole('textbox', { name: 'Link address' })
  await userEvent.clear(field)
  await userEvent.type(field, 'beauty')
  await userEvent.click(screen.getByRole('button', { name: 'Save address' }))
  expect(await screen.findByText('Another salon already uses this address')).toBeInTheDocument()
  expect(field).toHaveValue('beauty')
  expect(onSaved).not.toHaveBeenCalled()
})

it('cancels back to the current address', async () => {
  renderWithProviders(<BookingLinkAddress slug="studio-nova" onSaved={vi.fn()} />)
  await userEvent.click(screen.getByRole('button', { name: 'Change address' }))
  await userEvent.type(screen.getByRole('textbox', { name: 'Link address' }), '-x')
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
  expect(screen.queryByRole('textbox', { name: 'Link address' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Change address' }))
  expect(screen.getByRole('textbox', { name: 'Link address' })).toHaveValue('studio-nova')
})
