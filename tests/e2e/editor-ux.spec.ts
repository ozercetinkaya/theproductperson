import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

test('publish from the real editor, inspect SEO and navigate on mobile', async ({ page, baseURL }) => {
  if (!baseURL?.includes(':3100')) throw new Error('Isolated Docker test stack required.')
  const { id, token } = JSON.parse(readFileSync('test-results/persistence.json', 'utf8'))
  await page.context().addCookies([{ name: 'payload-token', value: token, url: baseURL, httpOnly: true, sameSite: 'Lax' }])
  await page.goto(`/admin/collections/posts/${id}`)
  await page.locator('input[name="title"]').fill('Published from the editor')
  const publish = page.getByRole('button', { name: /Publish changes|Yayınla/ }).first()
  await expect(publish).toBeEnabled({ timeout: 15000 })
  await publish.click()
  await expect(page.getByText('Published', { exact: true }).first()).toBeVisible({ timeout: 15000 })
  await page.getByText('SEO', { exact: true }).first().click()
  await expect(page.locator('input[name="meta.title"]')).toBeVisible()
  await page.screenshot({ path: '/tmp/productperson-admin-seo.png', fullPage: true })
  await page.goto('/blog/better-product-decisions')
  await expect(page.getByRole('heading', { name: 'Published from the editor' })).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/admin/collections/posts')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
})
