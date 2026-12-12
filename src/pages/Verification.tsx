import { Link } from 'react-router-dom'
import { Badge } from '@ottimo/components'
import { deliverables, lenses, process } from '../content'
import { PageShell } from '../components/SiteLayout'

export function Verification() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Verification</p>
        <h1>What gets checked, and what it cannot claim.</h1>
        <p className="lede">
          A public audit of a client site, using a browser and measurable evidence. The report distinguishes direct
          observations from interpretations, and makes unknown conditions visible rather than guessing.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/methodology">Read the methodology</Link>
          <Link className="btn btn-secondary" to="/pricing">See plans</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Coverage</p>
          <h2>Five lenses on one site.</h2>
          <p className="section-copy">
            The audit is organised around the lenses that most often affect a client site. Each finding points to
            the evidence that supports it, the affected pages or resources where available, and what should happen next.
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
      </section>

      <section className="section cta-band">
        <div>
          <p className="eyebrow">Start</p>
          <h2>Review one client site under a clear method.</h2>
        </div>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/pricing">See plans</Link>
          <Link className="btn btn-secondary" to="/sample">See a sample finding</Link>
        </div>
      </section>
    </PageShell>
  )
}