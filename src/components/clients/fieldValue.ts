import type { Schema } from '../../api/types'

export type FieldValue = string | number | boolean | string[] | null
// what both the staff list and the public booking card say about a field
export type FieldShape = Pick<Schema<'PublicClientFieldOut'>, 'id' | 'label' | 'kind' | 'options' | 'required'>

export const emptyValue = (value: FieldValue | undefined) =>
  value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)

// what the api gives for a file field (W94): no storage key, the download address
export type StoredFile = { filename: string; content_type: string; size_bytes: number; uploaded_at?: string; url: string }

export const isStoredFile = (value: unknown): value is StoredFile =>
  typeof value === 'object' && value !== null && typeof (value as StoredFile).url === 'string'
