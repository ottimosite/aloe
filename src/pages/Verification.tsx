import { Link } from 'react-router-dom'
import { Badge } from '@ottimo/components'
import { deliverables, lenses, plannedLens, process } from '../content'
import { startUrl } from '../content/site'
import { PageShell } from '../components/SiteLayout'

export function Verification() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Ottimo Performance Verification</p>
        <h1>Independent verification for your clients' sites.</h1>
        <p className="lede">
          A regular, done-for-you service for small agencies: we baseline your client's site in a real browser,
          prioritise the fixes, and support verifying the result after your work, within your audit allowance. Live
          audits measure performance, search visibility, accessibility, AI readiness and technical quality; experience
          is planned and is not included in live results yet.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={startUrl}>Start with your website</a>
          <Link className="btn btn-secondary" to="/methodology">Read the methodology</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">What we verify</p>
          <h2>Five lenses, measured on every audit.</h2>
          <p className="section-copy">
            Every verification audits your client's site across these five areas in a real browser. If a lens cannot
            be measured, the report says so — it never fills the gap with a number.
          </p>
        </div>
        <div className="grid five">
          {lenses.map((lens, index) => (
            <article className="panel lens-panel" key={lens.title}>
              <div className="lens-meta">
                <span className="panel-number">{String(index + 1).padStart(2, '0')}</span>
                <Badge tone="neutral">{lens.status}</Badge>
              </div>
              <h3>{lens.title}</h3>
              <p>{lens.body}</p>
            </article>
          ))}
        </div>
        <p className="muted">
          <strong>{plannedLens.label}.</strong> {plannedLens.body}
        </p>
      </section>

      <section className="section section-tinted">
        <div className="section-heading">
          <p className="eyebrow">Process</p>
          <h2>Baseline, prioritise, fix, verify.</h2>
        </div>
        <ol className="process-list">
          {process.map((step, index) => (
            <li key={step.title}>
              <span className="process-index">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Deliverables</p>
            <h2>The report is built for the next conversation.</h2>
          </div>
          <p className="section-copy">
            You receive a summary you can share, findings that support the summary, and a verification path for the
            work.
          </p>
        </div>
        <ul className="deliverable-list two">
          {deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section section-dark">
        <div className="section-heading">
          <p className="eyebrow">Boundaries</p>
          <h2>What an audit should not pretend to prove.</h2>
        </div>
        <div className="grid three">
          <article className="panel">
            <h3>Not a single score</h3>
            <p>A summary may be included, but it should be explainable and secondary to the evidence.</p>
          </article>
          <article className="panel">
            <h3>Not a guarantee of rankings or conversions</h3>
            <p>Technical observations identify conditions worth addressing; they do not prove future outcomes.</p>
          </article>
          <article className="panel">
            <h3>Not a compliance certificate</h3>
            <p>Accessibility findings support review and remediation. They are not a legal or conformance determination.</p>
          </article>
        </div>
        <p className="muted">
          AI readiness is not a visibility promise. It checks whether what your client offers is stated clearly
          enough for AI systems to understand; it cannot guarantee citation or ranking in AI answers.
        </p>
      </section>

      <section className="section cta-band">
        <div>
          <p className="eyebrow">Start</p>
          <h2>Review one client site under a clear method.</h2>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href={startUrl}>Start with your website</a>
          <Link className="btn btn-secondary" to="/pricing">See pricing</Link>
        </div>
      </section>
    </PageShell>
  )
}