/**
 * Prerender every public route to static HTML.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server entry).
 * Each route gets dist/<route>/index.html with its real markup, title and
 * meta already in the document, so first paint needs no JavaScript and
 * there is no flash of empty shell. Unknown routes get dist/404.html,
 * which Netlify serves with a real 404 status — there is no SPA fallback.
 * Also writes dist/sitemap.xml from the same route list.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const serverEntry = path.join(root, 'dist-server', 'entry-server.js')
const SITE_ORIGIN = 'https://ottimo-aloe.netlify.app'

const { render, routeMeta, notFoundMeta } = await import(pathToFileURL(serverEntry).href)

const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-html--> placeholder')
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function pageHtml(meta) {
  const appHtml = render(meta.path === '/404' ? '/this-page-does-not-exist' : meta.path)
  if (!appHtml.includes('<h1')) {
    throw new Error(`Prerender for ${meta.path} produced no <h1>; refusing to ship an empty shell`)
  }
  return template
    .replace('<!--app-html-->', appHtml)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.description)}$2`,
    )
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeHtml(meta.title)}$2`)
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(meta.description)}$2`,
    )
}

for (const meta of routeMeta) {
  const html = pageHtml(meta)
  const outFile =
    meta.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, meta.path.replace(/^\//, ''), 'index.html')
  mkdirSync(path.dirname(outFile), { recursive: true })
  writeFileSync(outFile, html)
  console.log(`prerendered ${meta.path} -> ${path.relative(root, outFile)} (${(html.length / 1024).toFixed(1)} kB)`)
}

writeFileSync(path.join(dist, '404.html'), pageHtml(notFoundMeta))
console.log('prerendered /404 -> dist/404.html')

const sitemapUrls = [...new Set(routeMeta.map((meta) => meta.path))]
  .map((route) => `  <url><loc>${SITE_ORIGIN}${route === '/' ? '/' : route}</loc></url>`)
  .join('\n')
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
)
console.log('wrote dist/sitemap.xml')

// The SSR bundle is a build intermediate, not a deployable asset.
rmSync(path.join(root, 'dist-server'), { recursive: true, force: true })
