import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ServiceForm from '../components/ServiceForm'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

describe('ServiceForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(
      routes({ '/employees/': [], '/users/': [{ id: 7, full_name: 'Test User', role: 'specialist' }] })
    )
  })

  it.each(['business_owner', 'specialist'])('includes the current %s without staff and selects them by default', async (role) => {
    signIn({ id: 7, role })
    vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [] }))
    vi.mocked(api.post).mockResolvedValue({ data: {} })
    renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
    const select = await screen.findByRole('combobox')
    expect(select).toHaveValue('7')
    expect(screen.getByRole('option', { name: /Test User/ })).toHaveValue('7')
    await userEvent.type(screen.getByPlaceholderText(/facial treatment/i), 'Massage')
    await userEvent.click(screen.getByRole('button', { name: /create service/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/services/', expect.objectContaining({ specialist_id: 7 })))
  })

  it('can assign a service to a specialist after the first hundred', async () => {
    signIn({ id: 7, role: 'business_owner' })
    const users = Array.from({ length: 125 }, (_, i) => ({ id: i + 100,
      full_name: `Specialist ${i + 1}`, email: `staff${i + 1}@example.cz`, role: 'specialist' }))
    vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': users }))
    vi.mocked(api.post).mockResolvedValue({ data: {} })
    renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
    const option = await screen.findByRole('option', { name: 'Specialist 125 (staff125@example.cz)' })
    await userEvent.selectOptions(option.closest('select')!, option)
    await userEvent.type(screen.getByPlaceholderText(/facial treatment/i), 'Massage')
    await userEvent.click(screen.getByRole('button', { name: /create service/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/services/', expect.objectContaining({ specialist_id: 224 })))
  })

  it('shows a retry instead of a truncated specialist list', async () => {
    signIn({ id: 7, role: 'business_owner' })
    const users = Array.from({ length: 125 }, (_, i) => ({ id: i + 100,
      full_name: `Specialist ${i + 1}`, role: 'specialist' }))
    const read = routes({ '/employees/': [], '/users/': users })
    vi.mocked(api.get).mockImplementation((url, config) => {
      if ((config?.params as { page?: number } | undefined)?.page === 2) return Promise.reject(apiError(500, 'Later staff unavailable'))
      return read(url, config)
    })
    renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load data')
    expect(screen.queryByRole('option', { name: /Specialist 1 / })).not.toBeInTheDocument()
    expect(screen.getByRole('option', { name: /Test User/ })).toBeInTheDocument()
    vi.mocked(api.get).mockImplementation(read)
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }))
    expect(await screen.findByRole('option', { name: 'Specialist 125 ()' })).toBeInTheDocument()
  })

  it('keeps the current user available when staff loading fails', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Offline'))
    renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
    expect(await screen.findByRole('option', { name: /Test User/ })).toHaveValue('7')
  })

  it('does not list the current user twice', async () => {
    renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
    await screen.findByRole('option', { name: /Test User/ })
    expect(screen.getAllByRole('option')).toHaveLength(1)
  })

  it('creates a service', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: {} })
    const onSuccess = vi.fn()
    renderWithProviders(<ServiceForm onSuccess={onSuccess} onCancel={() => {}} />)

    await userEvent.type(screen.getByPlaceholderText(/facial treatment/i), 'Facial Treatment')
    const [duration, price] = screen.getAllByRole('spinbutton')
    await userEvent.clear(duration)
    await userEvent.type(duration, '90')
    await userEvent.clear(price)
    await userEvent.type(price, '150')
    await userEvent.click(screen.getByRole('button', { name: /create|save/i }))

    await waitFor(() => expect(onSuccess).toHaveBeenCalled())
    expect(api.post).toHaveBeenCalledWith(
      '/services/',
      expect.objectContaining({ name: 'Facial Treatment', duration_minutes: 90, price: 150, specialist_id: 7 })
    )
  })

  describe('description', () => {
    const stones = {
      id: 4, name: 'Hot stones', duration_minutes: 60, price: 900, is_active: true, specialist_id: 7,
      specialist: { id: 7, full_name: 'Test User' }, specialist_ids: [7], specialists: [{ id: 7, full_name: 'Test User' }],
      description: 'Basalt stones, 50 °C',
    }

    beforeEach(() => {
      vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [], '/services/4': stones }))
      vi.mocked(api.put).mockResolvedValue({ data: {} })
    })

    it('sends the description of a new service', async () => {
      vi.mocked(api.post).mockResolvedValue({ data: {} })
      renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
      await userEvent.type(screen.getByPlaceholderText(/facial treatment/i), 'Massage')
      await userEvent.type(screen.getByRole('textbox', { name: 'Description' }), 'Whole body, 60 min')
      await userEvent.click(screen.getByRole('button', { name: /create service/i }))
      await waitFor(() => expect(api.post).toHaveBeenCalledWith('/services/', expect.objectContaining({ description: 'Whole body, 60 min' })))
    })

    it('loads the saved description and sends the edited one', async () => {
      const onSuccess = vi.fn()
      renderWithProviders(<ServiceForm serviceId={4} onSuccess={onSuccess} onCancel={() => {}} />)
      const field = await screen.findByDisplayValue('Basalt stones, 50 °C')
      await userEvent.clear(field)
      await userEvent.type(field, 'River stones')
      await userEvent.click(screen.getByRole('button', { name: /update service|save/i }))
      await waitFor(() => expect(onSuccess).toHaveBeenCalled())
      expect(api.put).toHaveBeenCalledWith('/services/4', expect.objectContaining({ description: 'River stones' }))
    })

    it('clears the description with null and sends only the fields the API takes', async () => {
      renderWithProviders(<ServiceForm serviceId={4} onSuccess={() => {}} onCancel={() => {}} />)
      await userEvent.clear(await screen.findByDisplayValue('Basalt stones, 50 °C'))
      await userEvent.click(screen.getByRole('button', { name: /update service|save/i }))
      await waitFor(() => expect(api.put).toHaveBeenCalled())
      const body = vi.mocked(api.put).mock.calls[0][1] as Record<string, unknown>
      expect(body.description).toBeNull()
      expect(Object.keys(body).sort()).toEqual(['buffer_after_minutes', 'buffer_before_minutes', 'capacity', 'description', 'duration_minutes', 'is_active', 'name', 'price', 'specialist_id', 'specialist_ids'])
    })
  })

  describe('group class seats', () => {
    const yoga = {
      id: 6, name: 'Yoga', duration_minutes: 60, price: 200, is_active: true, specialist_id: 7,
      specialist: { id: 7, full_name: 'Test User' }, specialist_ids: [7], specialists: [{ id: 7, full_name: 'Test User' }],
      capacity: 8,
    }

    it('creates an ordinary service with one seat', async () => {
      vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [],
        '/businesses/me/features': [{ key: 'group_classes', enabled: true, default: false, requires: [], paid: false }] }))
      vi.mocked(api.post).mockResolvedValue({ data: {} })
      renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
      await userEvent.type(screen.getByPlaceholderText(/facial treatment/i), 'Massage')
      expect(await screen.findByRole('spinbutton', { name: /seats/i })).toHaveValue(1)
      await userEvent.click(screen.getByRole('button', { name: /create service/i }))
      await waitFor(() => expect(api.post).toHaveBeenCalledWith('/services/', expect.objectContaining({ capacity: 1 })))
    })

    it('loads the seats of a group class and sends the changed number', async () => {
      vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [], '/services/6': yoga }))
      vi.mocked(api.put).mockResolvedValue({ data: {} })
      renderWithProviders(<ServiceForm serviceId={6} onSuccess={() => {}} onCancel={() => {}} />)
      const seats = await screen.findByRole('spinbutton', { name: /seats/i })
      expect(seats).toHaveValue(8)
      expect(screen.getByText(/group class/i)).toBeInTheDocument()
      await userEvent.clear(seats)
      await userEvent.type(seats, '12')
      await userEvent.click(screen.getByRole('button', { name: /update service|save/i }))
      await waitFor(() => expect(api.put).toHaveBeenCalledWith('/services/6', expect.objectContaining({ capacity: 12 })))
    })
  })
})


it('names the editable fields for keyboard and assistive navigation', async () => {
  vi.clearAllMocks()
  resetStores(); signIn({ id: 7, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [] }))
  renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
  expect(screen.getByRole('textbox', { name: /^Service Name/ })).toBeRequired()
  expect(screen.getByRole('spinbutton', { name: /^Duration/ })).toBeRequired()
  expect(screen.getByRole('spinbutton', { name: /^Price/ })).toBeRequired()
  expect(await screen.findByRole('combobox', { name: /^Primary Specialist/ })).toHaveValue('7')
})

it('does not offer a blank update when loading the saved service fails, and retries its saved values', async () => {
  vi.clearAllMocks()
  resetStores(); signIn({ id: 7, role: 'business_owner' })
  const other = routes({ '/employees/': [], '/users/': [] })
  vi.mocked(api.get).mockImplementation((url, config) => url === '/services/5'
    ? Promise.reject(apiError(503, 'Service unavailable')) : other(url, config))
  renderWithProviders(<ServiceForm serviceId={5} onSuccess={() => {}} onCancel={() => {}} />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load data')
  expect(screen.queryByRole('button', { name: 'Update Service' })).not.toBeInTheDocument()
  expect(api.put).not.toHaveBeenCalled()
  vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': [],
    '/services/5': { id: 5, name: 'Saved service', price: 99, duration_minutes: 45, is_active: false,
      specialist_id: 7, specialist_ids: [7], buffer_before_minutes: 5, buffer_after_minutes: 10 } }))
  await userEvent.click(screen.getByRole('button', { name: 'Retry' }))
  expect(await screen.findByRole('textbox', { name: /^Service Name/ })).toHaveValue('Saved service')
  expect(screen.getByRole('spinbutton', { name: /^Price/ })).toHaveValue(99)
  expect(screen.getByRole('spinbutton', { name: /^Duration/ })).toHaveValue(45)
  expect(screen.getByRole('checkbox', { name: 'Active' })).not.toBeChecked()
  vi.mocked(api.put).mockResolvedValue({ data: {} })
  await userEvent.click(screen.getByRole('button', { name: 'Update Service' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/services/5', expect.objectContaining({ buffer_before_minutes: 5, buffer_after_minutes: 10, is_active: false })))
})


it('keeps all additional specialists selectable after opening the optional team section', async () => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner' })
  const users = Array.from({ length: 125 }, (_, i) => ({ id: i + 100,
    full_name: `Specialist ${i + 1}`, email: `staff${i + 1}@example.cz`, role: 'specialist' }))
  vi.mocked(api.get).mockImplementation(routes({ '/employees/': [], '/users/': users }))
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
  await screen.findByRole('option', { name: 'Specialist 125 (staff125@example.cz)' })
  await userEvent.click(screen.getByText('Additional Specialists (Optional)'))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Specialist 125 (staff125@example.cz)' }))
  await userEvent.type(screen.getByRole('textbox', { name: /^Service Name/ }), 'Shared treatment')
  await userEvent.click(screen.getByRole('button', { name: 'Create Service' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/services/', expect.objectContaining({ specialist_id: 7, specialist_ids: [224] })))
})


it('includes an active linked employee absent from the specialist-role directory', async () => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/users/': [], '/employees/': [{ id: 1,
    employee_user_id: 88, business_owner_id: 7, is_active: true, base_salary: 0, commission_percentage: 0,
    employee_user: { id: 88, full_name: 'Alex Legacy', email: 'legacy@example.cz', role: 'employee' } }] }))
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
  const legacy = await screen.findByRole('option', { name: 'Alex Legacy (legacy@example.cz)' })
  await userEvent.selectOptions(legacy.closest('select')!, legacy)
  await userEvent.type(screen.getByRole('textbox', { name: /^Service Name/ }), 'Legacy staff treatment')
  await userEvent.click(screen.getByRole('button', { name: 'Create Service' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/services/', expect.objectContaining({ specialist_id: 88 })))
})

it('does not duplicate a linked employee already present in the specialist directory', async () => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/users/': [{ id: 88, full_name: 'Alex Current', email: 'current@example.cz', role: 'specialist' }],
    '/employees/': [{ id: 1, employee_user_id: 88, business_owner_id: 7, is_active: true,
      employee_user: { id: 88, full_name: 'Alex Legacy', email: 'legacy@example.cz', role: 'employee' } }] }))
  renderWithProviders(<ServiceForm onSuccess={() => {}} onCancel={() => {}} />)
  await screen.findByRole('option', { name: 'Alex Current (current@example.cz)' })
  expect(screen.getAllByRole('option').filter(option => option.getAttribute('value') === '88')).toHaveLength(1)
  expect(screen.queryByRole('option', { name: /Alex Legacy/ })).not.toBeInTheDocument()
})
