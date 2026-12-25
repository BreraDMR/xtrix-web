import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FeatureSwitches from '../components/business/FeatureSwitches'
import api from '../api/client'
import type { FeatureStateOut } from '../api/types'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const features: FeatureStateOut[] = [
  { key: 'loyalty', enabled: true, default: true, requires: [], paid: false },
  { key: 'waitlist', enabled: false, default: true, requires: [], paid: false },
  { key: 'assistant', enabled: true, default: true, requires: [], paid: false },
]

describe('FeatureSwitches', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/features': features }))
  })

  it('shows every feature of the salon with its state', async () => {
    renderWithProviders(<FeatureSwitches />)
    expect(await screen.findByRole('checkbox', { name: /loyalty/i })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: /waitlist/i })).not.toBeChecked()
    expect(screen.getByRole('checkbox', { name: /assistant/i })).toBeChecked()
  })

  it('names the switches of custom fields, segments, reviews, series, resources and group classes', async () => {
    const more = ['client_fields', 'client_segments', 'reviews', 'visit_series', 'resources', 'group_classes']
      .map((key) => ({ key, enabled: true, default: true, requires: [], paid: false }))
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/features': more }))
    renderWithProviders(<FeatureSwitches />)
    for (const name of ['Custom client fields', 'Client segments', 'Reviews', 'Recurring visits', 'Rooms and equipment', 'Group classes']) {
      expect(await screen.findByRole('checkbox', { name: new RegExp(name, 'i') })).toBeChecked()
    }
  })

  it('offers the questionnaire link in reminders, off by default and under questionnaires (W69)', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/features': [
      { key: 'questionnaires', enabled: true, default: true, requires: [], paid: false },
      { key: 'questionnaire_reminder', enabled: false, default: false, requires: ['questionnaires'], paid: false }] }))
    vi.mocked(api.put).mockResolvedValue({ data: { key: 'questionnaire_reminder', enabled: true, default: false,
      requires: ['questionnaires'], paid: false } })
    renderWithProviders(<FeatureSwitches />)
    const box = await screen.findByRole('checkbox', { name: /questionnaire link in reminders/i })
    expect(box).not.toBeChecked()
    expect(screen.getByText(/needs: questionnaires/i)).toBeInTheDocument()
    await userEvent.click(box)
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/features/questionnaire_reminder', { enabled: true }))
  })

  it('leaves group classes out of the list until the salon has them on', async () => {
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/features': [...features,
      { key: 'group_classes', enabled: false, default: false, requires: [], paid: false }] }))
    renderWithProviders(<FeatureSwitches />)
    await screen.findByRole('checkbox', { name: /loyalty/i })
    expect(screen.queryByRole('checkbox', { name: /group classes/i })).not.toBeInTheDocument()
  })

  it('switches a feature off for the salon', async () => {
    vi.mocked(api.put).mockResolvedValue({ data: { ...features[0], enabled: false } })
    renderWithProviders(<FeatureSwitches />)
    await userEvent.click(await screen.findByRole('checkbox', { name: /loyalty/i }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/features/loyalty', { enabled: false }))
  })

  it('says why a switch was refused next to the switches', async () => {
    vi.mocked(api.put).mockRejectedValue(apiError(409, 'First switch on: public_booking'))
    renderWithProviders(<FeatureSwitches />)
    await userEvent.click(await screen.findByRole('checkbox', { name: /waitlist/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent('First switch on: public_booking')
  })

  it('lets staff see the switches but not flip them', async () => {
    signIn({ id: 3, role: 'employee', employer_id: 2 })
    renderWithProviders(<FeatureSwitches />)
    expect(await screen.findByRole('checkbox', { name: /loyalty/i })).toBeDisabled()
  })
})
