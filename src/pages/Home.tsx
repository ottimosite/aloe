import { Link } from 'react-router-dom'
import { Badge } from '@ottimo/components'
import { faq, lenses, plannedLens, process, deliverables } from '../content'
import { startUrl } from '../content/site'
import { PageShell } from '../components/SiteLayout'

export function Home() {
  return (
    <PageShell>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Ottimo Performance Verification — for agencies</p>
          <h1>Prove the work worked. For your clients, with evidence.</h1>
          <p className="lede">
            Ottimo is a done-for-you verification service for small agencies. We audit your client's site in a real
            browser, prioritise what to fix, then a re-audit after the work, within your audit allowance, can show
            the client what actually changed — performance, search, accessibility, AI readiness and technical
            quality, with measured, inferred and unavailable kept distinct.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={startUrl}>Start with your website</a>
            <Link className="btn btn-secondary" to="/what">See how it works</Link>
          </div>
          <p className="hero-note">
            No admin access needed for a baseline. The agency keeps the client relationship and the implementation work.
          </p>
        </div>
        <aside className="hero-card" aria-label="Audit scope">
          <div className="hero-card-head">
            <Badge tone="neutral">Illustrative scope</Badge>
            <span>Baseline before the fix</span>
          </div>
          <h2>What gets verified</h2>
          <ul className="check-list">
            <li>Performance: weight, render work and delayed content</li>
            <li>Search visibility: discovery, titles, structure and clarity</li>
            <li>Accessibility: keyboard, structure and assistive technology</li>
            <li>Technical quality: security, crawl and resource signals</li>
            <li>AI readiness: whether what is offered is stated clearly enough to understand</li>
          </ul>
          <div className="hero-card-foot">
            <span>Five live lenses</span>
            <span>Report first, score second</span>
          </div>
        </aside>
      </section>

      <section className="trust-strip" aria-label="Principles">
        <span>Evidence-led</span>
        <span>Independent</span>
        <span>Client-ready</span>
        <span>Verified, not assumed</span>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">The problem</p>
          <h2>A single score hides the work.</h2>
          <p className="section-copy">
            A number can look reassuring while the real questions remain: what is slow, what is inaccessible, what is
            unclear, and what is simply unknown. Verification separates what was observed from what was inferred.
          </p>
        </div>
        <div className="grid three">
          <article className="panel">
            <span className="panel-number">01</span>
            <h3>One number is not a report</h3>
            <p>Scores are useful summaries. Clients and developers need the specific evidence that explains the summary.</p>
          </article>
          <article className="panel">
            <span className="panel-number">02</span>
            <h3>Absence is not zero</h3>
            <p>If evidence could not be collected, the honest answer is unavailable — not a perfect score.</p>
          </article>
          <article className="panel">
            <span className="panel-number">03</span>
            <h3>The work belongs to the agency</h3>
            <p>A verification report should help a team act, not replace the judgement of the people who know the site.</p>
          </article>
        </div>
      </section>

      <section className="section section-tinted">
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

      <section className="section">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">The loop</p>
            <h2>Baseline, prioritise, fix, verify.</h2>
          </div>
          <p className="section-copy">
            A baseline is only useful if it survives the work. The loop is designed to make the next audit comparable
            to the last.
          </p>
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

      <section className="section section-dark">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">What you receive</p>
            <h2>A report that supports action.</h2>
          </div>
          <p className="section-copy">
            The output is shaped around the next decision: what matters, what should happen next, and how to tell
            whether it worked.
          </p>
        </div>
        <ul className="deliverable-list">
          {deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="section-actions">
          <Link className="btn btn-primary" to="/sample">See a sample finding</Link>
          <Link className="btn btn-secondary" to="/pricing">See pricing</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Questions</p>
          <h2>What agencies ask before starting.</h2>
        </div>
        <div className="faq-list">
          {faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section cta-band">
        <div>
          <p className="eyebrow">Start with one site</p>
          <h2>Give your next client a baseline worth keeping.</h2>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href={startUrl}>Start with your website</a>
          <Link className="btn btn-secondary" to="/sample">See a sample finding</Link>
        </div>
      </section>
    </PageShell>
  )
}