import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import QuestionnairePage from '../pages/booking/Questionnaire'
import { renderWithProviders, resetStores } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

// W34: the guest sends health answers only with the explicit consent ticked
const form = {
  version: 1, name: 'Intake', description: null,
  fields: [{ key: 'allergies', label: 'Allergies', type: 'text', required: true, max_length: 200 }],
  expires_at: '2027-01-01T10:00:00Z', submitted_at: null, consent_version: '2026-12-23',
}

describe('questionnaire health-data consent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    sessionStorage.clear()
    sessionStorage.setItem('questionnaire_token', 'guest-token')
    vi.mocked(api.get).mockResolvedValue({ data: form })
    vi.mocked(api.post).mockResolvedValue({ data: { version: 1, submitted_at: '2026-12-23T10:00:00Z' } })
  })

  it('does not send the answers until the consent is ticked', async () => {
    renderWithProviders(<QuestionnairePage />)
    await userEvent.type(await screen.findByRole('textbox'), 'none')
    const consent = screen.getByRole('checkbox', { name: /including health data/i })
    expect(consent).not.toBeChecked()

    await userEvent.click(screen.getByRole('button', { name: 'Send answers' }))
    expect(await screen.findAllByText('Tick the consent to send the questionnaire.')).not.toHaveLength(0)
    expect(api.post).not.toHaveBeenCalled()

    await userEvent.click(consent)
    await userEvent.click(screen.getByRole('button', { name: 'Send answers' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith(
      '/public/questionnaires/answers',
      { answers: { allergies: 'none' }, health_consent: true },
      { headers: { 'X-Questionnaire-Token': 'guest-token' } },
    ))
  })
})
