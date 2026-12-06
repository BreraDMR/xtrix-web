import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientFields from '../components/clients/ClientFields'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const field = (id: number, label: string, kind: Schema<'ClientFieldOut'>['kind'], extra = {}): Schema<'ClientFieldOut'> => ({
  id, label, kind, options: null, required: false, in_card: true, in_visit: false, in_booking: false, position: id, ...extra,
})
let fields: Schema<'ClientFieldOut'>[]
let values: Schema<'ClientFieldValueOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  fields = [
    field(1, 'Allergy', 'text', { required: true }),
    field(2, 'Skin type', 'select', { options: ['dry', 'oily'] }),
    field(3, 'Tools', 'multiselect', { options: ['file', 'drill'] }),
    field(4, 'Photo consent', 'checkbox'),
    field(5, 'Hidden', 'text', { in_card: false }),
  ]
  values = [{ field_id: 1, value: 'Latex' }, { field_id: 3, value: ['drill'] }]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/client-fields') return { data: fields }
    if (url === '/clients/7/fields') return { data: values }
    throw new Error(`unexpected ${url}`)
  })
})

it('shows the card fields with saved values', async () => {
  renderWithProviders(<ClientFields clientId={7} />)
  expect(await screen.findByLabelText(/Allergy/)).toHaveValue('Latex')
  expect(screen.getByLabelText('drill')).toBeChecked()
  expect(screen.getByLabelText('file')).not.toBeChecked()
  expect(screen.queryByText('Hidden')).not.toBeInTheDocument()
})

it('saves only what changed, an empty choice clears it', async () => {
  vi.mocked(api.put).mockResolvedValue({ data: values })
  renderWithProviders(<ClientFields clientId={7} />)
  await screen.findByLabelText(/Allergy/)
  await userEvent.selectOptions(screen.getByLabelText('Skin type'), 'oily')
  await userEvent.click(screen.getByLabelText('Photo consent'))
  await userEvent.click(screen.getByLabelText('drill'))
  await userEvent.click(screen.getByRole('button', { name: 'Save fields' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/clients/7/fields', {
    values: { '2': 'oily', '4': true, '3': null },
  }))
})

it('shows nothing when the salon has no fields', async () => {
  fields = []
  const { container } = renderWithProviders(<ClientFields clientId={7} />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})
