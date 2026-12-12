import { expect, test } from '@playwright/test'
import { plans } from '@ottimo/contracts'

const routes = [
  '/',
  '/what',
  '/local-setup',
  '/pricing',
  '/signin',
  '/terms',
  '/privacy',
  '/contact',
  '/methodology',
  '/sample',
  '/nope',
]

test.describe('public pages', () => {
  for (const route of routes) {
    test(`renders ${route}`, async ({ page }) => {
      const errors: string[] = []
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      page.on('pageerror', (error) => errors.push(error.message))

      await page.goto(route)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('h1')).not.toHaveText('')
      expect(errors).toEqual([])
    })
  }

  test('landing uses the required CTA and names Shopify once in the FAQ', async ({ page }) => {
    await page.goto('/')
    const text = (await page.locator('body').textContent()) ?? ''

    expect(text).toContain('Start with your website')
    expect((text.match(/Shopify/g) ?? []).length).toBe(1)
    expect(text.toLowerCase()).not.toContain('white-label')
  })

  test('pricing facts come from the contracts plans', async ({ page }) => {
    await page.goto('/pricing')
    const text = await page.locator('body').textContent()

    for (const plan of plans) {
      expect(text).toContain(plan.name)
      expect(text).toContain(`$${plan.priceUsdMonthly}`)
    }
  })

  test('sign-in links to the current app and does not create a local session', async ({ page }) => {
    await page.goto('/signin')
    const link = page.getByRole('link', { name: /Go to sign in/i }).first()
    await expect(link).toHaveAttribute('href', /https:\/\/ottimo-site\.netlify\.app\/signin/)
    expect(await page.locator('body').textContent()).toContain('does not create accounts')
  })

  test('contact uses a form and publishes no mailto address', async ({ page }) => {
    await page.goto('/contact')
    await expect(page.locator('form.contact-form')).toBeVisible()
    expect(await page.locator('body').textContent()).not.toContain('mailto:')
  })

  test('local setup covers the engine entries, local stack and troubleshooting', async ({ page }) => {
    await page.goto('/local-setup')
    const text = await page.locator('body').textContent()
    expect(text).toContain('Mailpit')
    expect(text).toContain('@ottimo/engine/core')
    expect(text).toContain('Troubleshooting')
    expect(text).toContain('NETLIFY=true')
  })
})