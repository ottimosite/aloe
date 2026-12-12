/**
 * Static preview server for the prerendered dist/.
 *
 * Serves each route's prerendered index.html (like Netlify pretty URLs)
 * and dist/404.html with a real 404 status for unknown routes. Vite
 * preview cannot do this: its SPA fallback serves the home page HTML for
 * every route, which would hydrate against the wrong markup.
 */
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve(import.meta.dirname, '..', 'dist')
const args = process.argv.slice(2)
const argValue = (name, fallback) => {
  const index = args.indexOf(name)
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback
}
const host = argValue('--host', '127.0.0.1')
const port = Number(argValue('--port', process.env.PORT ?? '4173'))

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
}

function send(response, status, file) {
  const body = readFileSync(file)
  response.writeHead(status, {
    'content-type': mime[path.extname(file)] ?? 'application/octet-stream',
    'content-length': body.length,
  })
  response.end(body)
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? '/', `http://${host}:${port}`)
  const pathname = decodeURIComponent(url.pathname)
  const candidate = path.join(dist, pathname)

  // Refuse anything that escapes dist/.
  if (!candidate.startsWith(dist)) {
    send(response, 404, path.join(dist, '404.html'))
    return
  }

  if (existsSync(candidate) && statSync(candidate).isFile()) {
    send(response, 200, candidate)
    return
  }

  const directoryIndex = path.join(candidate, 'index.html')
  if (existsSync(directoryIndex)) {
    send(response, 200, directoryIndex)
    return
  }

  send(response, 404, path.join(dist, '404.html'))
})

server.listen(port, host, () => {
  console.log(`Previewing prerendered dist/ at http://${host}:${port}`)
})
