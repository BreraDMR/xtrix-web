import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientFieldsCard from '../components/business/ClientFieldsCard'
import ClientFields from '../components/clients/ClientFields'
import { renderWithProviders, resetStores, signIn } from '../test/render'

// W94: a salon field of type "file" - chosen in the settings, uploaded, downloaded and removed in the client card
vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const field = (id: number, label: string, kind: Schema<'ClientFieldOut'>['kind'], extra = {}): Schema<'ClientFieldOut'> => ({
  id, label, kind, options: null, required: false, in_card: true, in_visit: false, in_booking: false, position: id, ...extra,
})
const stored = {
  filename: 'consent.pdf', content_type: 'application/pdf', size_bytes: 2048, uploaded_at: '2026-12-24T09:00:00',
  url: '/clients/7/fields/2/file',
}
let fields: Schema<'ClientFieldOut'>[]
let values: Schema<'ClientFieldValueOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  fields = [field(1, 'Allergy', 'text'), field(2, 'Signed consent', 'file')]
  values = [{ field_id: 1, value: 'Latex' }, { field_id: 2, value: stored }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/client-fields') return { data: fields }
    if (url === '/clients/7/fields') return { data: values }
    if (url === stored.url) return { data: new Blob(['%PDF-1.4']) }
    throw new Error(`unexpected ${url}`)
  })
})

it('offers the file type and never asks it in online booking', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: field(3, 'Scan', 'file') })
  renderWithProviders(<ClientFieldsCard />)
  await screen.findByText('Allergy')
  expect(screen.getByText('Signed consent').closest('li')).toHaveTextContent(/Signed consent · File/)
  expect(screen.getByLabelText('Ask Signed consent in online booking')).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Field name'), 'Scan')
  await userEvent.selectOptions(screen.getByLabelText('Type'), 'file')
  expect(screen.getAllByLabelText('Ask in online booking').at(-1)).toBeDisabled()
  expect(screen.getByText('A file is not asked in online booking')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Add field' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/client-fields', {
    label: 'Scan', kind: 'file', required: false, in_booking: false, in_visit: false,
  }))
})

it('shows the stored file and downloads it through the api', async () => {
  const createObjectURL = vi.fn(() => 'blob:x')
  Object.assign(URL, { createObjectURL, revokeObjectURL: vi.fn() })
  renderWithProviders(<ClientFields clientId={7} />)
  expect(await screen.findByText('consent.pdf')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Download consent.pdf' }))
  await waitFor(() => expect(api.get).toHaveBeenCalledWith(stored.url, { responseType: 'blob' }))
  expect(createObjectURL).toHaveBeenCalled()
  // the file is not part of the values form
  expect(screen.getByRole('button', { name: 'Save fields' })).toBeDisabled()
})

it('uploads a file and shows the new one', async () => {
  values = [{ field_id: 1, value: 'Latex' }]
  vi.mocked(api.post).mockResolvedValue({ data: { field_id: 2, value: { ...stored, filename: 'scan.png' } } })
  renderWithProviders(<ClientFields clientId={7} />)
  expect(await screen.findByText('No file')).toBeInTheDocument()
  const file = new File(['png'], 'scan.png', { type: 'image/png' })
  await userEvent.upload(screen.getByLabelText('Upload file: Signed consent'), file)
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/clients/7/fields/2/file', expect.any(FormData),
    { headers: { 'Content-Type': 'multipart/form-data' } }))
  const form = vi.mocked(api.post).mock.calls[0][1] as FormData
  expect((form.get('file') as File).name).toBe('scan.png')
  expect(await screen.findByText('scan.png')).toBeInTheDocument()
  expect(api.put).not.toHaveBeenCalled()
})

it('refuses a file over 10 MB before sending it', async () => {
  values = []
  renderWithProviders(<ClientFields clientId={7} />)
  await screen.findByText('No file')
  const big = new File(['x'], 'huge.pdf', { type: 'application/pdf' })
  Object.defineProperty(big, 'size', { value: 11 * 1024 * 1024 })
  await userEvent.upload(screen.getByLabelText('Upload file: Signed consent'), big)
  expect(await screen.findByRole('alert')).toHaveTextContent('The file is larger than 10 MB')
  expect(api.post).not.toHaveBeenCalled()
})

it('removes the file after asking; a required one has no remove button', async () => {
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  renderWithProviders(<ClientFields clientId={7} />)
  await screen.findByText('consent.pdf')
  await userEvent.click(screen.getByRole('button', { name: 'Remove file consent.pdf' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/clients/7/fields/2/file'))
  expect(await screen.findByText('No file')).toBeInTheDocument()
})

it('a required file field cannot be emptied here', async () => {
  fields = [field(2, 'Signed consent', 'file', { required: true })]
  renderWithProviders(<ClientFields clientId={7} />)
  await screen.findByText('consent.pdf')
  expect(screen.queryByRole('button', { name: 'Remove file consent.pdf' })).not.toBeInTheDocument()
  expect(screen.getByLabelText('Upload file: Signed consent')).toBeInTheDocument()
})
