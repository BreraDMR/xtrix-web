// The same reduction the api applies (app/api/core/booking_slug.py), so the owner sees
// the address that will be kept before saving it.
const CYRILLIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k',
  л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', і: 'i', ї: 'yi', є: 'ye', ґ: 'g',
}
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function bookingSlugPreview(value: string): string {
  const folded = Array.from(value.toLowerCase(), (ch) => CYRILLIC[ch] ?? ch).join('')
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
  return folded.replace(/[^a-z0-9]+/g, '-').replace(/-{2,}/g, '-').replace(/^-+|-+$/g, '')
}

export function validBookingSlug(slug: string): boolean {
  return slug.length >= 3 && slug.length <= 64 && SLUG_PATTERN.test(slug)
}
