import { expect, test, type Page } from '@playwright/test'
import { apiUrl, newOwner, openAs, stabilizeTrialDate, stabilizeSessions } from './helpers'

// read the colour a theme token resolves to right now, so the test follows theme.css
// instead of pinning hex values that go stale with every palette change
const tokenColor = (page: Page, token: string) => page.evaluate(name => {
  const probe = document.createElement('div')
  probe.style.background = `var(${name})`
  document.body.appendChild(probe)
  const colour = getComputedStyle(probe).backgroundColor
  probe.remove()
  return colour
}, token)

test('account theme applies on the dashboard and follows the system when selected', async ({ page, request }) => {
  const owner = await newOwner(request)
  const saved = await request.put(`${apiUrl}/user-preferences/me`, {
    headers: owner.headers, data: { theme: 'dark' },
  })
  expect(saved.ok()).toBeTruthy()
  await page.emulateMedia({ colorScheme: 'light' })
  await openAs(page, owner)
  await expect(page.locator('html')).toHaveClass(/dark/)
  const darkBg = await tokenColor(page, '--workspace-bg')
  await expect(page.locator('body')).toHaveCSS('background-color', darkBg)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)

  await page.goto('/settings')
  await page.getByRole('button', { name: 'System', exact: true }).click()
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.locator('body')).toHaveCSS('background-color', darkBg)
  await page.goto('/clients')
  await expect(page.locator('main .ui-card').filter({ has: page.locator('table') }))
    .toHaveCSS('background-color', await tokenColor(page, '--workspace-panel'))
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  const lightBg = await tokenColor(page, '--workspace-bg')
  expect(lightBg).not.toBe(darkBg)
  await expect(page.locator('body')).toHaveCSS('background-color', lightBg)
})

for (const width of [1280, 375]) {
  for (const path of ['/clients', '/settings']) {
    test(`dark ${path.slice(1)} at ${width}px`, async ({ page, request }) => {
      const owner = await newOwner(request)
      const saved = await request.put(`${apiUrl}/user-preferences/me`, {
        headers: owner.headers, data: { theme: 'dark' },
      })
      expect(saved.ok()).toBeTruthy()
      await page.setViewportSize({ width, height: 900 })
      await stabilizeTrialDate(page)
      await stabilizeSessions(page)
      await openAs(page, owner, path)
      await expect(page.locator('html')).toHaveClass(/dark/)
      await page.waitForLoadState('networkidle')
      const trialText = page.locator('main > div[role="status"] > p')
      await expect(trialText).toBeVisible()
      await expect(trialText).toContainText('300 visits and 50 AI requests per day.')
      // fullPage leaves fixed bits (the phone tab bar) stuck where the first screen ended,
      // so grow the viewport to the whole page instead, like screenshots.spec does
      const height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({ width, height })
      const trialStyle = await page.addStyleTag({ content: 'main > div[role="status"] > p { visibility: hidden !important; }' })
      try {
        await expect(page).toHaveScreenshot(`dark-${path.slice(1)}-${width}.png`)
      } finally {
        await trialStyle.evaluate(element => element.parentNode?.removeChild(element))
      }
    })
  }
}
