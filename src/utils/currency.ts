
export type Currency = 'EUR' | 'USD' | 'CZK' | 'RUB' | 'UAH'

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  EUR: '€',
  USD: '$',
  CZK: 'Kč',
  RUB: '₽',
  UAH: '₴',
}

export const CURRENCIES: Currency[] = ['EUR', 'USD', 'CZK', 'RUB', 'UAH']


export function formatCurrency(amount: number | null | undefined, currency: Currency = 'EUR'): string {
  if (amount === null || amount === undefined) {
    return `0.00 ${CURRENCY_SYMBOLS[currency]}`
  }
  return `${amount.toFixed(2)} ${CURRENCY_SYMBOLS[currency]}`
}


// an amount in any currency code: the sign like everywhere else, the code only if we don't know it
export function formatMoney(amount: number, code: string): string {
  return code in CURRENCY_SYMBOLS ? formatCurrency(amount, code as Currency) : `${amount.toFixed(2)} ${code}`
}

export function getCurrencySymbol(currency: Currency = 'EUR'): string {
  return CURRENCY_SYMBOLS[currency]
}

// a price list: digits the way the language writes them, "Kč" rather than "CZK"; whole amounts go without ".00"
export function formatPrice(amount: number, code: string, locale: string, { min = Number.isInteger(amount) ? 0 : 2, max = 2 } = {}): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency', currency: code, currencyDisplay: 'narrowSymbol', minimumFractionDigits: min, maximumFractionDigits: max,
  }).format(amount)
}
