import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const assets = path.join(dist, 'assets')

const limits = {
  js: 500 * 1024,
  css: 150 * 1024,
  html: 30 * 1024,
}

function filesWithExtension(extension) {
  return readdirSync(assets).filter((file) => file.endsWith(extension))
}

let failed = false

for (const file of filesWithExtension('.js')) {
  const size = statSync(path.join(assets, file)).size
  const ok = size <= limits.js
  console.log(`${ok ? 'ok' : 'FAIL'} js ${file} ${(size / 1024).toFixed(1)} kB / ${(limits.js / 1024).toFixed(0)} kB`)
  if (!ok) failed = true
}

for (const file of filesWithExtension('.css')) {
  const size = statSync(path.join(assets, file)).size
  const ok = size <= limits.css
  console.log(`${ok ? 'ok' : 'FAIL'} css ${file} ${(size / 1024).toFixed(1)} kB / ${(limits.css / 1024).toFixed(0)} kB`)
  if (!ok) failed = true
}

const html = statSync(path.join(dist, 'index.html')).size
const htmlOk = html <= limits.html
console.log(`${htmlOk ? 'ok' : 'FAIL'} html index.html ${(html / 1024).toFixed(1)} kB / ${(limits.html / 1024).toFixed(0)} kB`)
if (!htmlOk) failed = true

if (failed) {
  console.error('Performance budget exceeded.')
  process.exit(1)
}

console.log('Performance budget passed.')