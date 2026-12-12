import { Link } from 'react-router-dom'
import { startUrl } from '../content/site'

export function NotFound() {
  return (
    <div className="page-shell">
      <section className="page-head">
        <p className="eyebrow">404</p>
        <h1>That page is not here.</h1>
        <p className="lede">The link may be out of date. Use the navigation or go back to the overview.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/">Go home</Link>
          <a className="btn btn-secondary" href={startUrl}>Start with your website</a>
        </div>
      </section>
    </div>
  )
}
