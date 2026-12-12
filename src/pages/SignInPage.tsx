import { Link } from 'react-router-dom'
import { signInUrl, startUrl } from '../content/site'
import { PageShell } from '../components/SiteLayout'

export function SignInPage() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Sign in</p>
        <h1>Sign in to Ottimo.</h1>
        <p className="lede">
          Accounts and workspaces live in the Ottimo app. Start there with your website and email address, or
          sign in if you already have a workspace — no password either way, and the emailed link lasts one hour
          and can only be used once.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={startUrl}>
            Start with your website
          </a>
          <a className="btn btn-secondary" href={signInUrl}>
            Sign in
          </a>
        </div>
        <p className="hero-note">You will continue on ottimo-site.netlify.app, where your workspace lives.</p>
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
              <h3>Enter your website and email on the Ottimo app</h3>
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
              <p>Your workspace, client sites and audit evidence live in the Ottimo app.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="section section-tinted">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">What happens in the app</p>
            <h2>Your workspace, your client sites, your evidence.</h2>
          </div>
          <p className="section-copy">
            In the app you add client websites, run audits, read the findings with their evidence, and re-audit
            after the work to verify what changed.
          </p>
        </div>
        <div className="section-actions">
          <a className="btn btn-primary" href={startUrl}>
            Start with your website
          </a>
          <Link className="btn btn-secondary" to="/local-setup">
            Read local setup
          </Link>
        </div>
      </section>
    </PageShell>
  )
}
