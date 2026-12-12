import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const assets = path.join(dist, 'assets')

const limits = {
  js: 500 * 1024,
  css: 150 * 1024,
  // Prerendered pages carry their full markup; the budget is per page.
  html: 64 * 1024,
}

let failed = false

function check(kind, file, size, limit) {
  const ok = size <= limit
  console.log(
    `${ok ? 'ok' : 'FAIL'} ${kind} ${file} ${(size / 1024).toFixed(1)} kB / ${(limit / 1024).toFixed(0)} kB`,
  )
  if (!ok) failed = true
}

for (const file of readdirSync(assets).filter((name) => name.endsWith('.js'))) {
  check('js', file, statSync(path.join(assets, file)).size, limits.js)
}

for (const file of readdirSync(assets).filter((name) => name.endsWith('.css'))) {
  check('css', file, statSync(path.join(assets, file)).size, limits.css)
}

// Every prerendered page: within budget and carrying real markup (an <h1>
// and the Ottimo title) before any JavaScript runs — the no-flash gate.
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return entry.name === 'assets' ? [] : htmlFiles(full)
    return entry.name.endsWith('.html') ? [full] : []
  })
}

for (const file of htmlFiles(dist)) {
  const relative = path.relative(dist, file)
  check('html', relative, statSync(file).size, limits.html)
  const html = readFileSync(file, 'utf8')
  if (!html.includes('<h1') || !html.includes('Ottimo')) {
    console.log(`FAIL prerender ${relative} has no <h1>/Ottimo markup before JS`)
    failed = true
  }
}

if (failed) {
  console.error('Performance budget exceeded.')
  process.exit(1)
}

console.log('Performance budget passed.')
