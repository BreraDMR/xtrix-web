import type { Schema } from '../../api/types'

type Kind = Schema<'ClientFieldOut'>['kind']

export const FIELD_KINDS: Kind[] = ['text', 'number', 'select', 'multiselect', 'date', 'datetime', 'checkbox', 'file']
export const LIST_KINDS: Kind[] = ['select', 'multiselect']
// a file is uploaded in the card; online booking never asks it (W94)
export const FILE_KIND: Kind = 'file'
// settings and the client card read the same list
export const CLIENT_FIELDS_KEY = ['client-fields']
