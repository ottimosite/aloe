import { Link } from 'react-router-dom'
import { Badge } from '@ottimo/components'
import { buildOptimizationActions } from '@ottimo/engine/core'
import { sampleIssues } from '../content'
import { PageShell } from '../components/SiteLayout'

const actions = buildOptimizationActions(sampleIssues)

export function SampleAudit() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Sample audit</p>
        <h1>Illustrative findings, not a live report.</h1>
        <p className="lede">
          These examples show the shape of an Ottimo finding: the observed issue, the reason it matters, the likely
          action and the criterion that should change when the work is complete.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/methodology">See the methodology</Link>
          <Link className="btn btn-secondary" to="/pricing">See plans</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">The sample</p>
          <h2>Three findings, one evidence trail.</h2>
        </div>
        <div className="grid three">
          {sampleIssues.map((issue) => (
            <article className="panel finding-card" key={issue.id}>
              <div className="lens-meta">
                <Badge tone={issue.severity === 'high' ? 'high' : issue.severity === 'medium' ? 'medium' : 'low'}>
                  {issue.severity} / {issue.category}
                </Badge>
                <Badge tone="neutral">{issue.confidence} confidence</Badge>
              </div>
              <h3>{issue.title}</h3>
              <p>{issue.summary}</p>
              <dl className="meta-list">
                <div>
                  <dt>Impact</dt>
                  <dd>{issue.impact}</dd>
                </div>
                <div>
                  <dt>Evidence</dt>
                  <dd>{issue.evidenceCount} signals</dd>
                </div>
                <div>
                  <dt>Pages</dt>
                  <dd>{issue.affectedPages?.length ?? 0}</dd>
                </div>
              </dl>
              <div className="action-verification">
                <span>Solution</span>
                <p>{issue.solution}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tinted">
        <div className="section-heading">
          <p className="eyebrow">Actions</p>
          <h2>What Ottimo core suggests next.</h2>
        </div>
        <div className="grid three">
          {actions.map((action) => (
            <article className="panel action-panel" key={action.id}>
              <div className="action-head">
                <Badge tone="medium">Priority {action.priorityScore}</Badge>
                <Badge tone="neutral">{action.impact}</Badge>
              </div>
              <h3>{action.title}</h3>
              <dl className="meta-list">
                <div>
                  <dt>Effort</dt>
                  <dd>{action.effort}</dd>
                </div>
                <div>
                  <dt>Confidence</dt>
                  <dd>{action.confidence}</dd>
                </div>
                <div>
                  <dt>Pages</dt>
                  <dd>{action.affectedPages.length}</dd>
                </div>
              </dl>
              <div className="action-verification">
                <span>Verification</span>
                <p>{action.verification[0]?.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="pricing-note">
          These actions are generated from the sample issues above using the public core module. They are illustrative
          and are not a guarantee of outcomes.
        </p>
      </section>

      <section className="section cta-band">
        <div>
          <p className="eyebrow">Next</p>
          <h2>Turn a real site into a real baseline.</h2>
        </div>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/pricing">See plans</Link>
          <Link className="btn btn-secondary" to="/verification">See coverage</Link>
        </div>
      </section>
    </PageShell>
  )
}