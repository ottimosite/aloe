import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="page-shell">
      <section className="page-head">
        <p className="eyebrow">404</p>
        <h1>That page is not here.</h1>
        <p className="lede">The link may be out of date. Use the navigation or go back to the overview.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/">Go home</Link>
          <Link className="btn btn-secondary" to="/sample">See a sample finding</Link>
        </div>
      </section>
    </div>
  )
}