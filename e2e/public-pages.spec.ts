import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test } from '@playwright/test'
import { plans } from '@ottimo/contracts'

const routes = [
  '/',
  '/what',
  '/verification',
  '/local-setup',
  '/pricing',
  '/signin',
  '/terms',
  '/privacy',
  '/contact',
  '/methodology',
]

const START_URL = 'https://ottimo-site.netlify.app/start'
const SIGN_IN_URL = 'https://ottimo-site.netlify.app/signin'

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
      await expect(page).toHaveTitle(/Ottimo/)
      expect(errors).toEqual([])
    })
  }

  test('unknown route renders the 404 page', async ({ page }) => {
    const response = await page.goto('/nope')
    expect(response?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveText('That page is not here.')
  })

  test('removed sample page is gone', async ({ page }) => {
    await page.goto('/sample')
    await expect(page.locator('h1')).toHaveText('That page is not here.')
  })

  test('every route is prerendered with real markup before JS', () => {
    for (const route of routes) {
      const file =
        route === '/'
          ? path.resolve('dist/index.html')
          : path.resolve('dist', route.slice(1), 'index.html')
      expect(existsSync(file), `${route} prerendered`).toBe(true)
      const html = readFileSync(file, 'utf8')
      expect(html).toContain('<h1')
      expect(html).toContain('Ottimo')
      expect(html).toContain('noindex')
    }
    const notFound = readFileSync(path.resolve('dist/404.html'), 'utf8')
    expect(notFound).toContain('That page is not here.')
    expect(readFileSync(path.resolve('dist/robots.txt'), 'utf8')).toContain('Disallow: /')
    expect(readFileSync(path.resolve('dist/sitemap.xml'), 'utf8')).toContain('/local-setup')
  })

  test('landing uses the required CTA and names Shopify once in the FAQ', async ({ page }) => {
    await page.goto('/')
    const text = (await page.locator('body').textContent()) ?? ''

    expect(text).toContain('Start with your website')
    expect(text).toContain('Who is Ottimo for?')
    expect((text.match(/Shopify/g) ?? []).length).toBe(1)
    expect(text.toLowerCase()).not.toContain('white-label')
    expect(text).not.toContain('Aloe')

    const ctas = page.getByRole('link', { name: 'Start with your website' })
    expect(await ctas.count()).toBeGreaterThanOrEqual(3)
    for (let i = 0; i < (await ctas.count()); i += 1) {
      await expect(ctas.nth(i)).toHaveAttribute('href', START_URL)
    }
  })

  test('methodology does not repeat the Shopify FAQ', async ({ page }) => {
    await page.goto('/methodology')
    const text = (await page.locator('body').textContent()) ?? ''
    expect(text).not.toContain('Shopify')
    expect(text).toContain('Sample priority')
    expect(text).toContain('not real-user field data')
  })

  test('pricing facts come from the contracts plans', async ({ page }) => {
    await page.goto('/pricing')
    const text = (await page.locator('body').textContent()) ?? ''

    for (const plan of plans) {
      expect(text).toContain(plan.name)
      expect(text).toContain(plan.tagline)
      if (plan.priceUsdMonthly === 0) {
        expect(text).toContain('Free')
      } else {
        expect(text).toContain(`$${plan.priceUsdMonthly}`)
      }
    }
    expect(text).toContain('Paid plans are not yet available to buy; Explore is open now.')
    expect(text).toContain('Audit attempts count towards the monthly allowance')
    await expect(page.getByRole('button', { name: 'Not yet available to buy' })).toHaveCount(2)
  })

  test('sign-in links to the current app start and sign-in', async ({ page }) => {
    await page.goto('/signin')
    await expect(
      page.getByRole('link', { name: 'Start with your website' }).first(),
    ).toHaveAttribute('href', START_URL)
    await expect(page.locator(`a[href="${SIGN_IN_URL}"]`)).toHaveCount(1)
    expect(await page.locator('body').textContent()).toContain('Accounts and workspaces live in the Ottimo app')
  })

  test('contact form honeypot is aligned and validation is enforced', async ({ page }) => {
    await page.goto('/contact')
    const form = page.locator('form.contact-form')
    await expect(form).toBeVisible()
    await expect(form).toHaveAttribute('data-netlify-honeypot', 'bot-field')
    await expect(form.locator('input[name="bot-field"]')).toHaveCount(1)
    await expect(form.locator('input[name="company"]')).toHaveCount(0)
    expect(await page.locator('body').textContent()).not.toContain('mailto:')

    // Native validation is not disabled: an empty form is invalid and a
    // too-short message is invalid.
    const emptyValid = await form.evaluate((el) => (el as HTMLFormElement).checkValidity())
    expect(emptyValid).toBe(false)
    await page.getByLabel('Your name').fill('Test')
    await page.getByLabel('Your email address').fill('test@example.com')
    await page.getByLabel('What happened').fill('short')
    const shortValid = await form.evaluate((el) => (el as HTMLFormElement).checkValidity())
    expect(shortValid).toBe(false)
  })

  test('local setup is the live-site, full-memory story', async ({ page }) => {
    await page.goto('/local-setup')
    const text = (await page.locator('body').textContent()) ?? ''
    expect(text).toContain('Audit your live site from your own machine.')
    expect(text).toContain('npm run supabase -- start')
    expect(text).toContain('Mailpit')
    expect(text).toContain('1024 MB')
    expect(text).toContain('Troubleshooting')
    expect(text).not.toContain('Gymshark')
    await expect(page).toHaveTitle(/Run Ottimo locally/)
  })
})
