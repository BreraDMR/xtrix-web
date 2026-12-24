import { test, expect } from '@playwright/test'
import { apiLogin, apiPost, apiUrl, field, newOwner, openAs, unique } from './helpers'

// A hired master with the default rights books their own client. The form needs the salon's services, and until
// 24.12 the API gave them only to people who may change the price list - so no master could save a visit.
test('a hired master books a visit and then moves it to a colleague', async ({ page, request }) => {
  const owner = await newOwner(request)
  const hire = (name: string, email: string) => apiPost<{ generated_password: string; employee_user_id: number }>(
    request, owner, '/employees/create-with-user', { full_name: name, email })
  const email = `${unique('petra')}@example.com`
  const petra = await hire('Petra Master', email)
  const eva = await hire('Eva Colleague', `${unique('eva')}@example.com`)
  await apiPost(request, owner, '/services/', { name: 'Master Cut', price: 45, duration_minutes: 60,
    specialist_id: petra.employee_user_id, specialist_ids: [petra.employee_user_id, eva.employee_user_id] })
  await apiPost(request, owner, '/clients/', { full_name: 'Mila Client', contact_phone: '+420777555999' })

  await openAs(page, { email, password: petra.generated_password }, '/app/visits')
  await page.getByRole('button', { name: 'New Visit' }).click()
  await field(page, /^Client/).selectOption({ label: 'Mila Client' })
  const service = page.getByRole('combobox').filter({ hasText: 'Master Cut' }).first()
  await service.selectOption({ index: 1 })
  await field(page, /^Start Date & Time/).fill('2030-03-04T10:00')
  const saved = page.waitForResponse((r) => r.url().endsWith('/visits/') && r.request().method() === 'POST')
  await page.getByRole('button', { name: 'Create Visit' }).click()
  const response = await saved
  expect(response.status(), await response.text()).toBe(200)
  const visit = await response.json() as { id: number; specialist_id: number }
  expect(visit.specialist_id).toBe(petra.employee_user_id)

  const master = await apiLogin(request, owner.email, owner.password)
  const moved = await request.put(`${apiUrl}/visits/${visit.id}`, {
    headers: master.headers, data: { specialist_id: eva.employee_user_id } })
  expect(moved.ok(), await moved.text()).toBeTruthy()
  expect((await moved.json()).specialist_id).toBe(eva.employee_user_id)
})
