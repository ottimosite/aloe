import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'

export { notFoundMeta, routeMeta } from './content/routes'

// Build-time prerender entry: scripts/prerender.mjs renders every public
// route to static HTML so first paint needs no JavaScript.
export function render(url: string): string {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}
