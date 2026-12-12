import { Link } from 'react-router-dom'
import { signInUrl } from '../content/site'
import { PageShell } from '../components/SiteLayout'

export function SignInPage() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Sign in</p>
        <h1>Sign in to Ottimo.</h1>
        <p className="lede">
          This public site does not create accounts or hold sessions. Continue to the current Ottimo app to sign in
          with your email address — no password, and a sign-in link that lasts one hour.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={signInUrl}>
            Go to sign in
          </a>
          <Link className="btn btn-secondary" to="/pricing">
            See pricing first
          </Link>
        </div>
        <p className="hero-note">
          You will move to the current Ottimo app. No authentication cookie moves between the two sites in this
          phase, and signing in here does not create an Aloe account.
        </p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">What happens next</p>
          <h2>One email, one link, then your workspace.</h2>
        </div>
        <ol className="process-list">
          <li>
            <span className="process-index">01</span>
            <div>
              <h3>Enter your email on the current app</h3>
              <p>Use the address you want to sign in with. There is no password to remember.</p>
            </div>
          </li>
          <li>
            <span className="process-index">02</span>
            <div>
              <h3>Open the sign-in link</h3>
              <p>The link arrives by email and can only be used once. If it expires, request a new one.</p>
            </div>
          </li>
          <li>
            <span className="process-index">03</span>
            <div>
              <h3>Continue to your Ottimo workspace</h3>
              <p>The current app owns the session and your workspace. Aloe stays a public interface.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="section section-tinted">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Why the split</p>
            <h2>One place for the public story, one for the account.</h2>
          </div>
          <p className="section-copy">
            Aloe can be public and independent while the authenticated product stays on its own site. That keeps
            the public surface simple and avoids moving sessions or cookies before the product is ready.
          </p>
        </div>
        <div className="section-actions">
          <a className="btn btn-primary" href={signInUrl}>
            Go to sign in
          </a>
          <Link className="btn btn-secondary" to="/local-setup">
            Read local setup
          </Link>
        </div>
      </section>
    </PageShell>
  )
}