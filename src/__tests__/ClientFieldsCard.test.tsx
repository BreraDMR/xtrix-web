import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientFieldsCard from '../components/business/ClientFieldsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'
import { useLocaleStore } from '../store/localeStore'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const field = (id: number, label: string, kind: Schema<'ClientFieldOut'>['kind'], extra = {}): Schema<'ClientFieldOut'> => ({
  id, label, kind, options: null, required: false, in_card: true, in_visit: false, in_booking: false, position: id, ...extra,
})
let fields: Schema<'ClientFieldOut'>[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  fields = [field(1, 'Allergy', 'text', { required: true }), field(2, 'Skin type', 'select', { options: ['dry', 'oily'] })]
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/client-fields') return { data: fields }
    throw new Error(`unexpected ${url}`)
  })
})

it('lists the salon fields with their type', async () => {
  renderWithProviders(<ClientFieldsCard />)
  expect(await screen.findByText('Allergy')).toBeInTheDocument()
  expect(screen.getByText('Skin type')).toBeInTheDocument()
  expect(screen.getByText(/dry, oily/)).toBeInTheDocument()
  expect(screen.getByText('Allergy').closest('li')).toHaveTextContent(/^Allergy · Text · required/)
})

it('names the field type in Czech', async () => {
  useLocaleStore.setState({ locale: 'cs' })
  renderWithProviders(<ClientFieldsCard />)
  expect(await screen.findByText('Allergy')).toBeInTheDocument()
  expect(screen.getByText('Allergy').closest('li')).toHaveTextContent(/^Allergy · Textové pole/)
})

it('adds a list field with its choices', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: field(3, 'Tools', 'multiselect', { options: ['file', 'drill'] }) })
  renderWithProviders(<ClientFieldsCard />)
  await screen.findByText('Allergy')
  await userEvent.type(screen.getByLabelText('Field name'), 'Tools')
  await userEvent.selectOptions(screen.getByLabelText('Type'), 'multiselect')
  await userEvent.type(screen.getByLabelText('Choices, one per line'), 'file{enter}drill')
  await userEvent.click(screen.getByLabelText('Required'))
  await userEvent.click(screen.getByRole('button', { name: 'Add field' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/client-fields', {
    label: 'Tools', kind: 'multiselect', options: ['file', 'drill'], required: true, in_booking: false, in_visit: false,
  }))
})

it('removes a field after asking', async () => {
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  renderWithProviders(<ClientFieldsCard />)
  await screen.findByText('Allergy')
  await userEvent.click(screen.getByRole('button', { name: 'Remove Allergy' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/client-fields/1'))
})
