import type { Schema } from '../../api/types'

export type FieldValue = string | number | boolean | string[] | null
// what both the staff list and the public booking card say about a field
export type FieldShape = Pick<Schema<'PublicClientFieldOut'>, 'id' | 'label' | 'kind' | 'options' | 'required'>

export const emptyValue = (value: FieldValue | undefined) =>
  value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)
