// XT-1170: a new visit being typed is kept in this tab, so a session that runs out does not lose it.
// sessionStorage: the tab only, gone when it closes; offered back only to the same person, at most 12 hours.
const KEY = 'xtrix-visit-draft'
const MAX_AGE_MS = 12 * 3600_000

export type VisitDraft<Form, Client, Item> = {
  userId: number
  savedAt: number
  formData: Form
  client: Client | null
  clientText: string
  newClientName: string | null
  newClientPhone: string
  itemsMode: boolean
  items: Item[]
}

export function saveVisitDraft<F, C, I>(draft: VisitDraft<F, C, I>): void {
  try { sessionStorage.setItem(KEY, JSON.stringify(draft)) } catch { /* full or blocked storage: nothing kept */ }
}

export function loadVisitDraft<F, C, I>(userId: number | undefined): VisitDraft<F, C, I> | null {
  if (!userId) return null
  try {
    const draft = JSON.parse(sessionStorage.getItem(KEY) || 'null') as VisitDraft<F, C, I> | null
    if (!draft || draft.userId !== userId || Date.now() - draft.savedAt > MAX_AGE_MS) return null
    return draft
  } catch {
    return null
  }
}

export function clearVisitDraft(): void {
  try { sessionStorage.removeItem(KEY) } catch { /* nothing to clear */ }
}
