import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ClientForm from '../components/ClientForm'
import api from '../api/client'
import { callingCode, phoneLanguage } from '../utils/phoneLanguage'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// W68 (J1 «язык по местоположению»): a foreign phone number picks a new client's language
describe('phoneLanguage', () => {
  it('reads the country calling code of an international number', () => {
    expect(callingCode('+420 777 000 111')).toBe('420')
    expect(callingCode('+48601000111')).toBe('48')
    expect(callingCode('+79161234567')).toBe('7')
    expect(callingCode('+380501234567')).toBe('380')
    expect(callingCode('777000111')).toBeNull()
    expect(callingCode('+4201')).toBeNull()
  })

  it('guesses only for foreign numbers of a salon whose country is known', () => {
    expect(phoneLanguage('+48601000111', 'Europe/Prague')).toBe('pl')
    expect(phoneLanguage('+4915112345678', 'Europe/Prague')).toBe('de')
    expect(phoneLanguage('+436641234567', 'Europe/Prague')).toBe('de')
    expect(phoneLanguage('+420777000111', 'Europe/Warsaw')).toBe('cs')
    expect(phoneLanguage('+420777000111', 'Europe/Prague')).toBeNull()
    expect(phoneLanguage('+380501234567', 'Europe/Prague')).toBeNull()
    expect(phoneLanguage('+48601000111', 'UTC')).toBeNull()
    expect(phoneLanguage('+48601000111', undefined)).toBeNull()
  })
})

describe('ClientForm: language from the phone number', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({
      '/businesses/me': { id: 1, name: 'Alpha', timezone: 'Europe/Prague' },
      '/clients/1': { id: 1, full_name: 'John Doe', language: 'ru', contact_phone: '+48601000111',
        created_at: '2026-10-01T10:00:00' },
    }))
    vi.mocked(api.post).mockResolvedValue({ data: {} })
  })

  it('a foreign number switches the language until the staff pick one', async () => {
    renderWithProviders(<ClientForm onSuccess={() => {}} onCancel={() => {}} />)
    const language = screen.getByLabelText(/language of messages/i) as HTMLSelectElement
    expect(language.value).toBe('en')

    await userEvent.type(screen.getByLabelText(/full name/i), 'Anna Kowalska')
    await userEvent.type(screen.getByLabelText(/phone 1/i), '+48 601 000 111')
    await waitFor(() => expect(language.value).toBe('pl'))
    expect(screen.getByText(/country of the phone number/i)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /create client/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/clients/', expect.objectContaining({ language: 'pl' })))
  })

  it('a local number keeps the staff language', async () => {
    renderWithProviders(<ClientForm onSuccess={() => {}} onCancel={() => {}} />)
    await userEvent.type(screen.getByLabelText(/full name/i), 'Olga')
    await userEvent.type(screen.getByLabelText(/phone 1/i), '+420777000111')
    await userEvent.click(screen.getByRole('button', { name: /create client/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/clients/', expect.objectContaining({ language: 'en' })))
  })

  it('the staff choice wins over the number', async () => {
    renderWithProviders(<ClientForm onSuccess={() => {}} onCancel={() => {}} />)
    const language = screen.getByLabelText(/language of messages/i) as HTMLSelectElement
    await userEvent.type(screen.getByLabelText(/full name/i), 'Hans')
    await userEvent.selectOptions(language, 'ru')
    await userEvent.type(screen.getByLabelText(/phone 1/i), '+4915112345678')
    expect(language.value).toBe('ru')
    await userEvent.click(screen.getByRole('button', { name: /create client/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/clients/', expect.objectContaining({ language: 'ru' })))
  })

  it('editing keeps the saved language whatever the number', async () => {
    renderWithProviders(<ClientForm clientId={1} onSuccess={() => {}} onCancel={() => {}} />)
    const language = screen.getByLabelText(/language of messages/i) as HTMLSelectElement
    await waitFor(() => expect(language.value).toBe('ru'))
  })
})
