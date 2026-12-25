import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import QuestionnaireAnswers from '../components/clients/QuestionnaireAnswers'
import QuestionnairePage from '../pages/booking/Questionnaire'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUg=='
const fields = [{ key: 'sign', label: 'Your signature', type: 'signature', required: true }]
const form = {
  version: 1, name: 'Consent', description: null, fields,
  expires_at: '2027-01-01T10:00:00Z', submitted_at: null,
}

function stubCanvas() {
  const context = {
    beginPath: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), stroke: vi.fn(), clearRect: vi.fn(),
    lineWidth: 0, lineCap: '', lineJoin: '', strokeStyle: '',
  }
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(PNG)
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue(
    { left: 0, top: 0, width: 600, height: 200, right: 600, bottom: 200, x: 0, y: 0, toJSON: () => ({}) },
  )
}

describe('questionnaire signature', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    sessionStorage.clear()
  })
  afterEach(() => vi.restoreAllMocks())

  it('lets the guest sign with a finger or mouse and sends the drawing', async () => {
    stubCanvas()
    sessionStorage.setItem('questionnaire_token', 'guest-token')
    vi.mocked(api.get).mockResolvedValue({ data: form })
    vi.mocked(api.post).mockResolvedValue({ data: { version: 1, submitted_at: '2026-12-22T10:00:00Z' } })
    renderWithProviders(<QuestionnairePage />)

    const pad = await screen.findByLabelText('Your signature')
    await userEvent.click(screen.getByRole('button', { name: 'Send answers' }))
    expect(await screen.findByText('Answer this question.')).toBeInTheDocument()
    expect(api.post).not.toHaveBeenCalled()

    fireEvent.pointerDown(pad, { clientX: 10, clientY: 10, pointerId: 1 })
    fireEvent.pointerMove(pad, { clientX: 60, clientY: 40, pointerId: 1 })
    fireEvent.pointerUp(pad, { clientX: 60, clientY: 40, pointerId: 1 })
    await userEvent.click(screen.getByRole('checkbox', { name: /including health data/i }))
    await userEvent.click(screen.getByRole('button', { name: 'Send answers' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith(
      '/public/questionnaires/answers', { answers: { sign: PNG }, health_consent: true }, { headers: { 'X-Questionnaire-Token': 'guest-token' } },
    ))
  })

  it('clears the drawing', async () => {
    stubCanvas()
    sessionStorage.setItem('questionnaire_token', 'guest-token')
    vi.mocked(api.get).mockResolvedValue({ data: form })
    renderWithProviders(<QuestionnairePage />)
    const pad = await screen.findByLabelText('Your signature')
    fireEvent.pointerDown(pad, { clientX: 10, clientY: 10, pointerId: 1 })
    fireEvent.pointerUp(pad, { clientX: 20, clientY: 20, pointerId: 1 })
    await userEvent.click(screen.getByRole('button', { name: 'Clear signature' }))
    await userEvent.click(screen.getByRole('button', { name: 'Send answers' }))
    expect(await screen.findByText('Answer this question.')).toBeInTheDocument()
    expect(api.post).not.toHaveBeenCalled()
  })

  it('shows the salon the signature as a picture, not as text', async () => {
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    vi.mocked(api.get).mockResolvedValue({ data: {
      version: 1, name: 'Consent', description: null, fields, answers: { sign: PNG }, submitted_at: '2026-12-22T10:00:00Z',
    } })
    renderWithProviders(<QuestionnaireAnswers visitId={3} />)
    const image = await screen.findByRole('img', { name: 'Signature: Your signature' })
    expect(image).toHaveAttribute('src', PNG)
    expect(screen.queryByText(PNG)).not.toBeInTheDocument()
  })
})
