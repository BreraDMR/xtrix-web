/** A drawn questionnaire signature is shown only when it is the PNG data URL the server accepts. */
export function signatureSource(value: unknown): string | null {
  return typeof value === 'string' && value.startsWith('data:image/png;base64,') ? value : null
}
