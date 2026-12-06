import type { Locale } from '../store/localeStore'

// "7 days" needs a real plural in Russian, Czech and Polish (день/дня/дней, den/dny/dní, dzień/dni)
const DAY_FORMS: Record<Locale, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  en: { one: 'day', other: 'days' },
  ru: { one: 'день', few: 'дня', many: 'дней', other: 'дня' },
  cs: { one: 'den', few: 'dny', many: 'dne', other: 'dní' },
  pl: { one: 'dzień', few: 'dni', many: 'dni', other: 'dnia' },
  de: { one: 'Tag', other: 'Tage' },
}

export function formatDays(count: number, locale: Locale): string {
  const rule = new Intl.PluralRules(locale === 'cs' ? 'cs' : locale).select(count)
  const forms = DAY_FORMS[locale]
  return `${count} ${forms[rule] ?? forms.other}`
}
