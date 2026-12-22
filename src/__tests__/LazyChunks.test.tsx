import { describe, it, expect, vi } from 'vitest'

// The first screen should not carry charts, PDF, canvas and Excel code (W12): pages load on demand,
// and the heavy libraries only when someone exports or imports.
const loaded = new Set<string>()
vi.mock('recharts', async (original) => { loaded.add('recharts'); return original() })
vi.mock('jspdf', async (original) => { loaded.add('jspdf'); return original() })
vi.mock('xlsx', async (original) => { loaded.add('xlsx'); return original() })
vi.mock('html2canvas', async (original) => { loaded.add('html2canvas'); return original() })

describe('code on demand', () => {
  it('opens the app shell without the heavy libraries', async () => {
    await import('../App')
    expect([...loaded]).toEqual([])
  })

  it('keeps PDF, canvas and Excel out of the export dialog until something is exported', async () => {
    await import('../components/ExportModal')
    await import('../components/ImportClientsModal')
    expect([...loaded]).toEqual([])
  })

  it('loads the Excel reader when a sheet is read', async () => {
    const { readSheetRows } = await import('../utils/sheets')
    const XLSX = await vi.importActual<typeof import('xlsx')>('xlsx')
    const book = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([['Name', 'Phone'], ['Jana', '+420777123456']]), 'Clients')
    const bytes = XLSX.write(book, { type: 'array', bookType: 'xlsx' }) as ArrayBuffer
    expect(await readSheetRows(bytes)).toEqual([['Name', 'Phone'], ['Jana', '+420777123456']])
    expect(loaded.has('xlsx')).toBe(true)
  })
})
