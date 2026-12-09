import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const jana = { id: 3, full_name: 'Jana Nováková', contact_phone: '+420777000111', language: 'cs', created_at: '2026-10-01T10:00:00' }
const eva = { id: 9, full_name: 'Eva Svobodová' }
const petra = { id: 10, full_name: 'Petra Malá' }
const manicure = { id: 5, name: 'Manicure', duration_minutes: 60, price: 900, is_active: true, specialist_id: 9, specialist: eva }
const pedicure = { id: 6, name: 'Pedicure', duration_minutes: 40, price: 500, is_active: true, specialist_id: 10, specialist: petra }

describe('four hands in the visit form', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 9, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(routes({
      '/clients/': [jana],
      '/services/': [manicure, pedicure],
      '/services/5': { ...manicure, specialists: [eva] },
      '/services/6': { ...pedicure, specialists: [petra, eva] },
    }))
  })

  it('runs a service together with the previous one and counts the longest, not the sum', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { id: 12 } })
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    const client = await screen.findByRole('option', { name: 'Jana Nováková' })
    await userEvent.selectOptions(client.closest('select')!, client)
    const service = await screen.findByRole('option', { name: /Manicure/ })
    await userEvent.selectOptions(service.closest('select')!, service)
    await userEvent.click(screen.getByRole('button', { name: /add service/i }))
    await userEvent.selectOptions(screen.getByLabelText('Service 2'), '6')
    await waitFor(() => expect(screen.getByLabelText('Specialist 2')).toHaveValue('9'))
    await userEvent.selectOptions(screen.getByLabelText('Specialist 2'), '10')
    expect(screen.getByText(`${60 + 40} min`)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('checkbox', { name: 'At the same time as the previous service 2' }))
    expect(screen.getByText('60 min')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /create visit/i }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/', expect.objectContaining({
      items: [
        { service_id: 5, specialist_id: 9 },
        { service_id: 6, specialist_id: 10, parallel: true },
      ],
    })))
  })

  it('has no "same time" box on the first service', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    const service = await screen.findByRole('option', { name: /Manicure/ })
    await userEvent.selectOptions(service.closest('select')!, service)
    await userEvent.click(screen.getByRole('button', { name: /add service/i }))
    expect(screen.queryByRole('checkbox', { name: 'At the same time as the previous service 1' })).not.toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'At the same time as the previous service 2' })).toBeInTheDocument()
  })
})
