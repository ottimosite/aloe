import { expect, test } from '@playwright/test'

const routes = ['/', '/what', '/local-setup', '/pricing', '/signin', '/terms', '/privacy', '/contact', '/methodology']

test.describe('internal links', () => {
  for (const route of routes) {
    test(`all internal links from ${route} resolve`, async ({ page, request }) => {
      await page.goto(route)
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((links) =>
        links
          .map((link) => (link as HTMLElement).getAttribute('href'))
          .filter((href): href is string => Boolean(href)),
      )
      const unique = [...new Set(hrefs)].filter((href) => !href.startsWith('/#'))

      expect(unique.length).toBeGreaterThan(0)
      for (const href of unique) {
        const response = await request.get(href, { maxRedirects: 0 })
        expect(response.status(), `${href} from ${route}`).toBe(200)
      }
    })
  }
})
