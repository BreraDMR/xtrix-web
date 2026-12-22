import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CatalogImport from '../components/import/CatalogImport'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

const preview = {
  kind: 'services', applied: false, columns: { name: 'Name', price: 'Price' },
  counts: { create: 1, update: 1, unchanged: 0, error: 1 },
  rows: [
    { row_number: 2, key: 'Ladies cut', action: 'create', errors: [] },
    { row_number: 3, key: 'Full colour', action: 'update', errors: [] },
    { row_number: 4, key: 'Pedicure', action: 'error', errors: ['price_invalid'] },
  ],
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
})

describe('catalogue import (R8)', () => {
  it('checks the file first, then imports the good rows', async () => {
    vi.mocked(api.post).mockResolvedValueOnce({ data: preview })
      .mockResolvedValueOnce({ data: { ...preview, applied: true } })
    renderWithProviders(<CatalogImport />)
    await userEvent.selectOptions(screen.getByLabelText('What to import'), 'services')
    const file = new File(['Name;Price\nLadies cut;500\n'], 'services.csv', { type: 'text/csv' })
    await userEvent.upload(screen.getByLabelText('Catalogue file'), file)
    await userEvent.click(screen.getByRole('button', { name: 'Check file' }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/imports/catalog/services',
      expect.any(FormData), expect.objectContaining({ params: { apply: false } })))
    const table = await screen.findByRole('table', { name: 'Catalogue rows' })
    expect(within(table).getByText('Ladies cut')).toBeInTheDocument()
    expect(within(table).getByText('Will be added')).toBeInTheDocument()
    expect(within(table).getByText('Will be updated')).toBeInTheDocument()
    expect(within(table).getByText('The price is not a number')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Import 2 rows' }))
    await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/businesses/me/imports/catalog/services',
      expect.any(FormData), expect.objectContaining({ params: { apply: true } })))
    expect(await screen.findByText(/Imported: 1 added, 1 updated/)).toBeInTheDocument()
  })

  it('offers staff and balances only to a salon', async () => {
    signIn({ id: 2, role: 'specialist', business_id: null })
    renderWithProviders(<CatalogImport />)
    const kinds = within(screen.getByLabelText('What to import')).getAllByRole('option').map(option => option.getAttribute('value'))
    expect(kinds).toEqual(['services'])
  })
})
