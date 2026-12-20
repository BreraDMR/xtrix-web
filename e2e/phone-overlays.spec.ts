import { test, expect, type Page } from '@playwright/test'
import { newOwner, openAs } from './helpers'

// What sits on top at the centre of the phone bottom bar.
async function barCovered(page: Page) {
  const bar = await page.locator('nav.crm-mobile-nav').boundingBox()
  expect(bar).not.toBeNull()
  return page.evaluate(([x, y]) => !document.elementFromPoint(x, y)?.closest('nav.crm-mobile-nav'), [bar!.x + bar!.width / 2, bar!.y + bar!.height / 2])
}

const overlays = [
  { path: '/app/finance', open: 'Add Expense', field: /^Amount/ },
  { path: '/app/inventory', open: 'Add Product', field: /^Name/ },
]
for (const overlay of overlays) {
  test(`the ${overlay.open} form covers the phone bottom bar`, async ({ page, request }) => {
    const owner = await newOwner(request)
    await page.setViewportSize({ width: 360, height: 800 })
    await openAs(page, owner, overlay.path)
    expect(await barCovered(page)).toBe(false)
    await page.getByRole('button', { name: overlay.open, exact: true }).first().click()
    await expect(page.getByText(overlay.open, { exact: true }).last()).toBeVisible()
    // Page overlays used to stay under the bar: the workspace was its own stacking context.
    expect(await barCovered(page)).toBe(true)
  })
}
