import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import QuestionnaireFiles from '../components/clients/QuestionnaireFiles'
import api from '../api/client'
import type { QuestionnaireAttachmentOut } from '../api/types'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

const file: QuestionnaireAttachmentOut = {
  id: 7, filename: 'scan.pdf', content_type: 'application/pdf', size_bytes: 2048,
  uploaded_at: '2026-12-01T10:00:00Z', url: '/visits/3/questionnaire/attachments/7/file',
}

describe('QuestionnaireFiles', () => {
  const createObjectURL = vi.fn(() => 'blob:file')
  const revokeObjectURL = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 2, role: 'business_owner', business_id: 1 })
    Object.assign(URL, { createObjectURL, revokeObjectURL })
  })
  afterEach(() => vi.restoreAllMocks())

  it('downloads a file through the API with the staff session, not by a bare link', async () => {
    const blob = new Blob(['%PDF-1.4'], { type: 'application/pdf' })
    vi.mocked(api.get).mockResolvedValue({ data: blob })
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    renderWithProviders(<QuestionnaireFiles files={[file]} />)

    expect(screen.queryByRole('link', { name: /scan\.pdf/ })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /download scan\.pdf/i }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith(file.url, { responseType: 'blob' }))
    expect(createObjectURL).toHaveBeenCalledWith(blob)
    expect(click).toHaveBeenCalled()
  })

  it('says so when the file cannot be downloaded', async () => {
    vi.mocked(api.get).mockRejectedValue(apiError(404, 'gone'))
    renderWithProviders(<QuestionnaireFiles files={[file]} />)
    await userEvent.click(screen.getByRole('button', { name: /download scan\.pdf/i }))
    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })

  it('shows the size when there is nothing to download', () => {
    renderWithProviders(<QuestionnaireFiles files={[{ ...file, url: null }]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByText('2 KB')).toBeInTheDocument()
  })
})
