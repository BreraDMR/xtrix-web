// Reads the first sheet of an Excel file as rows of cells. The xlsx library loads only here (W12).
export async function readSheetRows(bytes: ArrayBuffer): Promise<unknown[][]> {
  const XLSX = await import('xlsx')
  const workbook = XLSX.read(bytes, { type: 'array' })
  const worksheet = workbook.Sheets[workbook.SheetNames[0]]
  return XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' }) as unknown[][]
}
