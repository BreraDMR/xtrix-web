// XT-1173: an answer of a questionnaire as words - yes/no for a tick, the option's label for a choice.
// The fields here may come loosely typed (the client portal), so every shape is checked.
type LooseField = { type?: unknown; options?: unknown }
type Words = { yes: string; no: string }

function optionLabel(field: LooseField, value: unknown): string {
  const options = Array.isArray(field.options) ? field.options as { value?: unknown; label?: unknown }[] : []
  const match = options.find((option) => option?.value === value)
  return typeof match?.label === 'string' ? match.label : String(value)
}

export function answerText(field: LooseField, value: unknown, words: Words): string {
  if (value === null || value === undefined || value === '') return ''
  if (typeof value === 'boolean') return value ? words.yes : words.no
  if (Array.isArray(value)) return value.map((item) => answerText(field, item, words)).filter(Boolean).join(', ')
  // a signature or any other structure is not text
  if (typeof value === 'object') return ''
  if (field.type === 'single_choice' || field.type === 'multi_choice') return optionLabel(field, value)
  return String(value)
}
