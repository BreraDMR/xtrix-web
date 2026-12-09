import { useState } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientFieldsCard from '../components/business/ClientFieldsCard'
import ClientFields from '../components/clients/ClientFields'
import ContactStep from '../components/booking/ContactStep'
import type { ContactDetails } from '../components/booking/types'
import VisitDetailsDialog from '../components/calendar/VisitDetailsDialog'
import type { CalendarVisit } from '../components/calendar/DayGrid'
import BookingPage from '../pages/booking/BookingPage'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

type Field = Schema<'ClientFieldOut'>
type PublicField = Schema<'PublicClientFieldOut'>

const field = (id: number, label: string, kind: Field['kind'], extra: Partial<Field> = {}): Field => ({
  id, label, kind, options: null, required: false, in_card: true, in_visit: false, in_booking: false,
  position: id, ...extra,
})

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  window.history.replaceState(null, '', '/')
})

describe('field settings', () => {
  beforeEach(() => {
    signIn({ id: 2, role: 'business_owner' })
    vi.mocked(api.get).mockImplementation(async (url) => {
      if (url === '/businesses/me/client-fields') return { data: [field(1, 'Allergy', 'text', { in_booking: true })] }
      throw new Error(`unexpected ${url}`)
    })
  })

  it('adds a field asked in online booking and shown in the visit', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: field(2, 'Skin type', 'text') })
    renderWithProviders(<ClientFieldsCard />)
    await screen.findByText('Allergy')
    await userEvent.type(screen.getByLabelText('Field name'), 'Skin type')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Ask in online booking' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Show in the visit' }))
    await userEvent.click(screen.getByRole('button', { name: 'Add field' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/client-fields', {
      label: 'Skin type', kind: 'text', required: false, in_booking: true, in_visit: true,
    }))
  })

  it('switches where an existing field shows up', async () => {
    vi.mocked(api.put).mockResolvedValue({ data: field(1, 'Allergy', 'text') })
    renderWithProviders(<ClientFieldsCard />)
    await screen.findByText('Allergy')
    const booking = screen.getByRole('checkbox', { name: 'Ask Allergy in online booking' })
    expect(booking).toBeChecked()
    await userEvent.click(booking)
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/client-fields/1', { in_booking: false }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Show Allergy in the visit' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/client-fields/1', { in_visit: true }))
  })
})

describe('fields in the visit', () => {
  const fields = [
    field(1, 'Allergy', 'text', { in_visit: true }),
    field(2, 'Card only', 'text'),
  ]

  beforeEach(() => {
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(async (url) => {
      if (url === '/businesses/me/client-fields') return { data: fields }
      if (url === '/clients/1/fields') return { data: [{ field_id: 1, value: 'Latex' }, { field_id: 2, value: 'x' }] }
      throw new Error(`unexpected ${url}`)
    })
  })

  it('shows only the visit fields and saves them to the client', async () => {
    vi.mocked(api.put).mockResolvedValue({ data: [{ field_id: 1, value: 'Latex, nickel' }] })
    renderWithProviders(<ClientFields clientId={1} where="visit" />)
    const allergy = await screen.findByLabelText('Allergy')
    expect(allergy).toHaveValue('Latex')
    expect(screen.queryByText('Card only')).not.toBeInTheDocument()
    await userEvent.type(allergy, ', nickel')
    await userEvent.click(screen.getByRole('button', { name: 'Save fields' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/clients/1/fields', { values: { 1: 'Latex, nickel' } }))
  })

  it('puts the visit fields into the visit window', async () => {
    const visit = {
      id: 5, client_id: 1, client_name: 'Anna Novak', specialist_id: 7, status: 'planned', price: 500,
      service_name: 'Haircut', date_start: new Date().toISOString(), date_end: null,
      created_at: new Date().toISOString(), items: [], late_cancel: false,
    } as unknown as CalendarVisit
    renderWithProviders(<VisitDetailsDialog visit={visit} name="Anna Novak" timeZone="Europe/Prague" canManage
      onClose={vi.fn()} onMoved={vi.fn()} onEdit={vi.fn()} />)
    const dialog = screen.getByRole('dialog')
    expect(await within(dialog).findByLabelText('Allergy')).toHaveValue('Latex')
    expect(within(dialog).queryByText('Card only')).not.toBeInTheDocument()
  })
})

describe('fields in online booking', () => {
  const asked: PublicField[] = [
    { id: 1, label: 'Allergy', kind: 'text', options: null, required: true },
    { id: 3, label: 'First visit', kind: 'checkbox', options: null, required: false },
  ]

  function Harness({ onSubmit }: { onSubmit: (answers: Record<string, unknown>) => void }) {
    const [value, setValue] = useState<ContactDetails>({
      fullName: 'Jana', phone: '', email: 'jana@example.com', marketingConsent: false, processingConsent: true,
    })
    const [answers, setAnswers] = useState<Record<string, unknown>>({})
    return (
      <ContactStep value={value} onChange={setValue} fields={asked} answers={answers} onAnswersChange={setAnswers}
        onSubmit={() => onSubmit(answers)} onBack={() => {}} />
    )
  }

  it('asks the salon fields and wants the required ones', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByText('Fill in this field')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()

    await userEvent.type(screen.getByLabelText(/Allergy/), 'Latex')
    await userEvent.click(screen.getByLabelText('First visit'))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(onSubmit).toHaveBeenCalledWith({ 1: 'Latex', 3: true })
  })

  it('sends the answers with the booking', async () => {
    const START = '2026-11-02T09:00:00Z'
    vi.mocked(api.get).mockImplementation(routes({
      '/public/booking/demo': {
        name: 'Field Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague',
        description: null, address: null, phone: null, email: null, deposit_type: 'none', fields: asked,
      },
      '/public/booking/demo/services': [{ id: 7, name: 'Cut', duration_minutes: 30, price: 40 }],
      '/public/booking/demo/staff': [{ id: 3, full_name: 'Mia Master', position: 'Master' }],
      '/public/booking/demo/slots': {
        timezone: 'Europe/Prague', days: [{ date: '2026-11-02', slots: [{ start: START, staff_id: 3 }] }],
      },
    }) as never)
    vi.mocked(api.post).mockResolvedValue({ data: {
      id: 77, start: START, end: '2026-11-02T09:30:00Z', service_name: 'Cut', staff_id: 3, staff_name: 'Mia Master',
      price: 40, currency: 'EUR', status: 'planned', timezone: 'Europe/Prague', manage_token: 'm', payment: null,
    } })
    renderWithProviders(
      <MemoryRouter initialEntries={['/booking/demo?service=7']}>
        <Routes><Route path="/booking/:slug" element={<BookingPage />} /></Routes>
      </MemoryRouter>,
      { router: false },
    )
    await userEvent.click(await screen.findByRole('button', { name: /Mia Master/ }))
    await userEvent.click(await screen.findByRole('button', { name: /\d{2}:\d{2}/ }))
    await userEvent.type(screen.getByLabelText(/^Name/), 'Nora Guest')
    await userEvent.type(screen.getByLabelText('Email'), 'nora@example.com')
    await userEvent.type(screen.getByLabelText(/Allergy/), 'None')
    await userEvent.click(
      screen.getByLabelText(/I agree that the salon may process my details to create and manage this booking/i))
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Confirm booking' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith(
      '/public/booking/demo/bookings', expect.objectContaining({ fields: { 1: 'None' } })))
  })
})
