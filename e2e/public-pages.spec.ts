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
      if (plan.id === 'free') {
        expect(text).toContain('Free')
        expect(text).not.toContain('$0')
      } else {
        expect(text).toContain(`$${plan.priceUsdMonthly}`)
      }
    }
    expect(text).toContain('Audit attempts count towards the monthly allowance')
  })

  test('sign-in links to the current app and does not create a local session', async ({ page }) => {
    await page.goto('/signin')
    const start = page.getByRole('link', { name: /Start with your website/i }).first()
    await expect(start).toHaveAttribute('href', /https:\/\/ottimo-site\.netlify\.app\/start/)
    const signIn = page.locator('a[href="https://ottimo-site.netlify.app/signin"]').first()
    await expect(signIn).toHaveText(/Sign in/)
    expect(await page.locator('body').textContent()).toContain('Accounts and workspaces live in the Ottimo app')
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