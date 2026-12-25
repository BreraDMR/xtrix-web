import { beforeEach, expect, it } from 'vitest'
import { apiErrorMessage } from '../api/errors'
import { useLocaleStore } from '../store/localeStore'
import { apiError } from '../test/render'

// XT-1209 / XT-1197: the plan refusals come with a code; the screens say them in the user's language
beforeEach(() => useLocaleStore.setState({ locale: 'en' }))

it.each([
  [409, 'employee_limit_reached', 'Your plan allows no more employees. Choose a bigger plan on the Subscription page.'],
  [400, 'plan_too_small_for_staff', 'This plan allows fewer employees than the salon has now. Choose a bigger plan or deactivate employees first.'],
  [400, 'plan_interval_change', 'Monthly and yearly billing cannot be switched in place.'],
])('%s %s', (status, code, text) => {
  expect(apiErrorMessage(apiError(status, 'english from the api', { code, limit: 3, active: 3 }), 'fallback')).toBe(text)
})

it('speaks the user language', () => {
  useLocaleStore.setState({ locale: 'ru' })
  expect(apiErrorMessage(apiError(409, 'x', { code: 'employee_limit_reached' }), 'fallback')).toMatch(/тариф/)
})
