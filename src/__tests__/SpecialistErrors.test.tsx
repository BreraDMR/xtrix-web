import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, screen } from '@testing-library/react'
import SpecialistProfile from '../pages/SpecialistProfile'
import SpecialistTypeSelector from '../components/SpecialistTypeSelector'
import api from '../api/client'
import { useLocaleStore } from '../store/localeStore'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

// a dropped connection has no API body, so the page's own fallback is all the user sees
describe('specialist errors in the chosen language', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    useLocaleStore.setState({ locale: 'ru' })
  })

  it('says the profile was not saved in Russian', async () => {
    signIn({ id: 3, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(routes({
      '/specialist-profiles/me': { id: 1, user_id: 3, business_type: 'salon', specialist_category: 'beauty', is_verified: 'no', created_at: '', updated_at: '' },
    }))
    vi.mocked(api.put).mockRejectedValue(new Error('Network Error'))
    renderWithProviders(<SpecialistProfile />)
    fireEvent.click(await screen.findByRole('button', { name: 'Редактировать' }))
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить' }))
    expect(await screen.findByText('Не удалось сохранить профиль')).toBeInTheDocument()
    expect(screen.queryByText(/Failed to update profile/)).not.toBeInTheDocument()
  })

  it('says the specialist types did not load in Russian', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('Network Error'))
    renderWithProviders(<SpecialistTypeSelector onChange={() => {}} />)
    expect(await screen.findByText('Не удалось загрузить типы специалистов')).toBeInTheDocument()
    expect(screen.queryByText(/Failed to load/)).not.toBeInTheDocument()
  })
})
