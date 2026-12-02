import type { ClientPage } from './types'

type Page<T> = Omit<ClientPage, 'items'> & { items: T[] }

interface AllPagesOptions {
  // read the pages after the first this many at a time; the API pool is small, keep it low
  parallel?: number
}

// Export every server page. Never download a plausible-looking partial file when
// rows move between pages while the export is being prepared.
export async function allPages<T extends { id: number }>(
  read: (page: number) => Promise<Page<T>>,
  { parallel = 1 }: AllPagesOptions = {},
): Promise<T[]> {
  const first = await read(1)
  const total = first.total
  const check = (result: Page<T>, page: number) => {
    if (result.page !== page || result.total !== total || result.per_page < 1 || result.per_page !== first.per_page ||
        result.pages !== Math.ceil(total / result.per_page)) throw new Error('Export data changed')
    if (page < result.pages && result.items.length !== result.per_page) throw new Error('Incomplete export page')
  }
  check(first, 1)
  const pages: Page<T>[] = [first]
  let next = 2
  const worker = async () => {
    while (next <= first.pages) {
      const page = next++
      const result = await read(page)
      check(result, page)
      pages[page - 1] = result
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, parallel) }, worker))

  const rows: T[] = []
  const ids = new Set<number>()
  for (const result of pages) {
    for (const row of result.items) {
      if (ids.has(row.id)) throw new Error('Export data changed')
      ids.add(row.id)
      rows.push(row)
    }
  }
  if (rows.length !== total) throw new Error('Incomplete export')
  return rows
}
