import { test, expect } from '@playwright/test'
import { newOwner, openAs } from './helpers'

// Pages found too wide on a 360 px phone (W10 walk-through): nothing may push the page sideways.
const pages = [
  { path: '/app/questionnaires', heading: 'Questionnaires' },
]

for (const { path, heading } of pages) {
  test(`${path} fits a 360 px phone`, async ({ page, request }) => {
    const owner = await newOwner(request)
    await page.setViewportSize({ width: 360, height: 800 })
    await openAs(page, owner, path)
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible()
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(sideways).toBe(0)
  })
}
