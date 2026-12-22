import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { cs, enUS, ru } from 'date-fns/locale'
import api from '../api/client'
import SalaryStatement from '../components/SalaryStatement'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'
import { shortWeekday } from '../utils/dates'

// A salon in Prague: its December starts at 23:00 UTC on 30 November
vi.stubEnv('TZ', 'Europe/Prague')
afterAll(() => { vi.unstubAllEnvs() })

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

describe('short weekday names', () => {
  it('uses the usual two-letter Russian names, not the three-letter forms', () => {
    const monday = new Date(2024, 0, 1)
    expect(shortWeekday(monday, ru)).toBe('пн')
    expect(shortWeekday(new Date(2024, 0, 3), ru)).toBe('ср')
    expect(shortWeekday(monday, enUS)).toBe('Mon')
    expect(shortWeekday(monday, cs)).toBe('pon')
  })
})

describe('salary statement PDF', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 1, role: 'business_owner', business_id: 1 })
  })

  it('names the file after the local first day of the period', async () => {
    vi.mocked(api.get).mockImplementation(((url: string) => url.endsWith('/pdf')
      ? Promise.resolve({ data: new Blob(['%PDF']) })
      : routes({ '/employees/2/salary/5/lines': [] })(url)) as typeof api.get)
    Object.assign(URL, { createObjectURL: vi.fn(() => 'blob:x'), revokeObjectURL: vi.fn() })
    const names: string[] = []
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { names.push(this.download) })
    renderWithProviders(<SalaryStatement manager={false} salary={{ id: 5, employee_id: 2, status: 'accrued',
      period_start: '2026-11-30T23:00:00Z', period_end: '2026-12-31T22:59:59Z', currency: 'CZK' }} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Download PDF' }))
    await waitFor(() => expect(names).toEqual(['salary-2026-12-01.pdf']))
    click.mockRestore()
  })
})
