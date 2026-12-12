import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@ottimo/components/styles'
import './styles.css'
import { App } from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Missing #root element')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are prerendered to static HTML at build time; hydrate that markup
// instead of replacing it, so there is no flash or layout shift on load.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
