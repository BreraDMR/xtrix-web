import type { Locale } from '../store/localeStore'

// "7 days" needs a real plural in Russian, Czech and Polish (день/дня/дней, den/dny/dní, dzień/dni)
const DAY_FORMS: Record<Locale, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  en: { one: 'day', other: 'days' },
  ru: { one: 'день', few: 'дня', many: 'дней', other: 'дня' },
  cs: { one: 'den', few: 'dny', many: 'dne', other: 'dní' },
  pl: { one: 'dzień', few: 'dni', many: 'dni', other: 'dnia' },
  de: { one: 'Tag', other: 'Tage' },
}

// "3 visits": визит/визита/визитов, návštěva/návštěvy/návštěv, wizyta/wizyty/wizyt; zero is said in words
const VISIT_FORMS: Record<Locale, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string; none: string }> = {
  en: { one: 'visit', other: 'visits', none: 'no visits' },
  ru: { one: 'визит', few: 'визита', many: 'визитов', other: 'визита', none: 'нет визитов' },
  cs: { one: 'návštěva', few: 'návštěvy', many: 'návštěvy', other: 'návštěv', none: 'žádné návštěvy' },
  pl: { one: 'wizyta', few: 'wizyty', many: 'wizyt', other: 'wizyty', none: 'brak wizyt' },
  de: { one: 'Termin', other: 'Termine', none: 'keine Termine' },
}

export function formatVisits(count: number, locale: Locale): string {
  const forms = VISIT_FORMS[locale]
  if (count === 0) return forms.none
  return `${count} ${forms[new Intl.PluralRules(locale).select(count)] ?? forms.other}`
}

export function formatDays(count: number, locale: Locale): string {
  const rule = new Intl.PluralRules(locale === 'cs' ? 'cs' : locale).select(count)
  const forms = DAY_FORMS[locale]
  return `${count} ${forms[rule] ?? forms.other}`
}

const MONTH_FORMS: Record<Locale, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  en: { one: 'month', other: 'months' },
  ru: { one: 'месяц', few: 'месяца', many: 'месяцев', other: 'месяца' },
  cs: { one: 'měsíc', few: 'měsíce', many: 'měsíce', other: 'měsíců' },
  pl: { one: 'miesiąc', few: 'miesiące', many: 'miesięcy', other: 'miesiąca' },
  de: { one: 'Monat', other: 'Monate' },
}

export function formatMonths(count: number, locale: Locale): string {
  const forms = MONTH_FORMS[locale]
  return `${count} ${forms[new Intl.PluralRules(locale).select(count)] ?? forms.other}`
}
