import type { Schema } from '../../api/types'

type Kind = Schema<'ClientFieldOut'>['kind']

export const FIELD_KINDS: Kind[] = ['text', 'number', 'select', 'multiselect', 'date', 'datetime', 'checkbox']
export const LIST_KINDS: Kind[] = ['select', 'multiselect']
// settings and the client card read the same list
export const CLIENT_FIELDS_KEY = ['client-fields']
