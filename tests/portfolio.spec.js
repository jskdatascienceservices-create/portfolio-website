import { test, expect } from '@playwright/test'
import { meta, projects, skillLevels } from '../src/data/content.js'

async function ready(page, path = '/') {
  await page.goto(path)
  await expect(page.locator('[data-loader]')).toHaveCount(0)
  await page.evaluate(() => document.fonts.ready)
}

async function navigate(page, label) {
  await page.getByRole('button', { name: 'Open menu', exact: true }).click()
  const menu = page.getByRole('dialog', { name: 'Menu', exact: true })
  await expect(menu).toBeVisible()
  await menu.getByRole('link', { name: new RegExp(label, 'i') }).first().click()
  await expect(menu).not.toBeVisible()
}

test('renders the supplied content and working local documents', async ({ page, request }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  await ready(page)
  await expect(page).toHaveTitle(meta.title)
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(meta.name)
  await expect(page.locator('#projects article')).toHaveCount(projects.length)
  await expect.poll(() => page.locator('[data-hero-line]').evaluateAll((lines) => lines.every((el) => {
    const a = el.getBoundingClientRect()
    const b = el.parentElement.getBoundingClientRect()
    return a.top < b.bottom - 20 && a.bottom > b.top
  }))).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  for (const project of projects) {
    await expect(page.locator(`#project-${project.id}`)).toHaveText(project.title)
    for (const link of project.links.filter((item) => item.href.startsWith('/'))) {
      const response = await request.get(link.href)
      expect(response.status()).toBe(200)
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
    }
  }
  expect(errors).toEqual([])
})

test('menu traps focus, closes with Escape, and navigates to projects', async ({ page }) => {
  await ready(page)
  const trigger = page.getByRole('button', { name: 'Open menu', exact: true })
  await trigger.click()
  const menu = page.getByRole('dialog', { name: 'Menu', exact: true })
  await expect(menu).toBeVisible()
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab')
    expect(await page.evaluate(() => !!document.activeElement.closest('#site-menu'))).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expect(menu).not.toBeVisible()
  await expect(trigger).toBeFocused()
  await navigate(page, 'Projects')
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('#projects')).toBeFocused()
  const top = await page.locator('#projects').evaluate((el) => el.getBoundingClientRect().top)
  expect(top).toBeGreaterThanOrEqual(-2)
  expect(top).toBeLessThanOrEqual(100)
  const flip = page.locator('#projects article').first().getByRole('button', { name: /Switch project preview/ })
  await flip.click()
  await expect(flip).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('[data-alternate-preview]').first()).toHaveAttribute('aria-hidden', 'false')
})

test('journey and skill content stay reachable with motion disabled', async ({ page }, testInfo) => {
  await ready(page, '/#journey')
  await expect(page.locator('#journey')).toBeFocused()
  const nativeStrip = testInfo.project.name !== 'desktop'
  const region = page.getByRole('region', { name: 'Journey milestones' })
  if (nativeStrip) {
    await expect(page.locator('.pin-spacer')).toHaveCount(0)
    await region.evaluate((el) => { el.scrollLeft = el.scrollWidth })
    await expect.poll(() => page.locator('#journey article').last().evaluate((el) => el.getBoundingClientRect().left < innerWidth)).toBe(true)
  } else {
    await expect(page.locator('.pin-spacer')).toHaveCount(1)
    const x = await page.locator('#journey article').last().evaluate((el) => el.getBoundingClientRect().left)
    await page.mouse.wheel(0, 600)
    await expect.poll(() => page.locator('#journey article').last().evaluate((el) => el.getBoundingClientRect().left)).toBeLessThan(x - 200)
  }
  await navigate(page, 'Skills')
  await expect(page.locator('#skills')).toBeFocused()
  if (nativeStrip) await expect(page.locator('.marquee-track')).toHaveCount(0)
  else {
    await page.getByRole('button', { name: 'Pause marquee' }).click()
    await expect(page.getByRole('button', { name: 'Resume marquee' })).toHaveAttribute('aria-pressed', 'true')
  }
  for (const skill of skillLevels) {
    const meter = page.getByRole('meter', { name: skill.label, exact: true })
    await expect(meter).toHaveAttribute('aria-valuenow', String(skill.value))
  }
  await navigate(page, 'Contact')
  await expect(page.locator('#contact')).toBeFocused()
  await expect.poll(() => page.locator('[data-closing-line]').evaluateAll((lines) => lines.every((el) => el.getBoundingClientRect().top < el.parentElement.getBoundingClientRect().bottom - 20))).toBe(true)
})
