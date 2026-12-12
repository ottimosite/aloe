import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brand, nav } from '../content'
import { startUrl } from '../content/site'

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="wordmark" to="/" aria-label="Aloe home">
            <span className="wordmark-mark" aria-hidden="true">A</span>
            <span>{brand.name}</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} to={item.href}>{item.label}</Link>
            ))}
          </nav>
          <a className="btn btn-primary btn-small header-cta" href={startUrl}>Start with your website</a>
        </div>
      </header>

      <main id="main">
        {children}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <p className="footer-wordmark">{brand.name}</p>
            <p className="footer-copy">{brand.footer}</p>
          </div>
          <div className="footer-links" aria-label="Footer">
            <Link to="/what">What Ottimo does</Link>
            <Link to="/local-setup">Local setup</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/signin">Sign in</Link>
            <Link to="/methodology">Methodology</Link>
            <Link to="/sample">See a sample finding</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Independent verification for agencies.</span>
          <span>Measured, inferred, unavailable — kept distinct.</span>
        </div>
      </footer>
    </div>
  )
}

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="page-shell">{children}</div>
}