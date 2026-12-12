import { type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { brand, nav } from '../content'
import { startUrl } from '../content/site'

// Ottimo mark: an aloe rosette — pointed leaves fanning from one centre —
// drawn as inline SVG so it paints with the prerendered HTML, no request.
export function OttimoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label="Ottimo" focusable="false">
      <rect width="48" height="48" rx="13" fill="#0c2b1f" />
      <g fill="none" strokeLinecap="round">
        <path d="M24 38 C24 30 24 20 24 10" stroke="#d8f36b" strokeWidth="3.4" />
        <path d="M24 38 C19 32 15.5 25 14 16" stroke="#7fd08a" strokeWidth="3.2" />
        <path d="M24 38 C29 32 32.5 25 34 16" stroke="#7fd08a" strokeWidth="3.2" />
        <path d="M24 38 C16.5 34.5 12 29.5 10 22" stroke="#3f9e63" strokeWidth="3" />
        <path d="M24 38 C31.5 34.5 36 29.5 38 22" stroke="#3f9e63" strokeWidth="3" />
      </g>
      <circle cx="24" cy="39" r="2.6" fill="#eaf7d8" />
    </svg>
  )
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="wordmark" to="/" aria-label="Ottimo home">
            <OttimoMark className="wordmark-mark" />
            <span>{brand.name}</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            {nav.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a className="btn btn-primary btn-small header-cta" href={startUrl}>
            Start with your website
          </a>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div>
            <p className="footer-wordmark">
              <OttimoMark className="footer-mark" />
              <span>{brand.name}</span>
            </p>
            <p className="footer-copy">{brand.footer}</p>
          </div>
          <div className="footer-links" aria-label="Footer">
            <Link to="/what">What Ottimo does</Link>
            <Link to="/local-setup">Local setup</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/signin">Sign in</Link>
            <Link to="/methodology">Methodology</Link>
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
