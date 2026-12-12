import { Link } from 'react-router-dom'
import { plans } from '@ottimo/contracts'
import { PageShell } from '../components/SiteLayout'

export function Pricing() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Pricing</p>
        <h1>Start with one site. Scale across clients.</h1>
        <p className="lede">
          Plans are set for agencies that need a repeatable baseline and a clearer handoff. Prices are shown in USD;
          the UK equivalent is discussed before a start.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/verification">See what verification covers</Link>
          <Link className="btn btn-secondary" to="/sample">See a sample finding</Link>
        </div>
      </section>

      <section className="section">
        <div className="plan-grid">
          {plans.map((plan) => (
            <article className="panel plan-card" key={plan.id}>
              <div className="plan-head">
                <p className="eyebrow">{plan.name}</p>
                <h2>{plan.name}</h2>
                <p className="plan-tagline">{plan.tagline}</p>
              </div>
              <p className="price">
                ${plan.priceUsdMonthly}
                <span className="price-period"> / month</span>
              </p>
              <ul className="check-list">
                {plan.inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                className={plan.id === 'partner' ? 'btn btn-primary' : 'btn btn-secondary'}
                to="/verification"
              >
                {plan.id === 'free' ? 'Start with the public audit' : 'Talk through scope'}
              </Link>
            </article>
          ))}
        </div>
        <p className="pricing-note">
          Every plan is a starting point, not a promise. A scope conversation should confirm pages, browser coverage,
          monitoring expectations and what the agency will own after the work.
        </p>
      </section>

      <section className="section section-dark">
        <div className="section-heading">
          <p className="eyebrow">What is not included</p>
          <h2>Clear scope matters.</h2>
        </div>
        <div className="grid three">
          <article className="panel">
            <h3>Implementation</h3>
            <p>The agency owns the client work. Aloe verifies it; it does not silently become the development team.</p>
          </article>
          <article className="panel">
            <h3>Continuous scheduling</h3>
            <p>Monitoring is hands-on for now. Regular re-audits and checks are done by a person, not a scheduler.</p>
          </article>
          <article className="panel">
            <h3>Guarantees about outcomes</h3>
            <p>Reports identify conditions and priorities; they do not guarantee rankings, conversions or revenue.</p>
          </article>
        </div>
      </section>

      <section className="section cta-band">
        <div>
          <p className="eyebrow">Next step</p>
          <h2>Bring one site and a clear decision.</h2>
        </div>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/methodology">Read the methodology</Link>
          <Link className="btn btn-secondary" to="/sample">Open the sample audit</Link>
        </div>
      </section>
    </PageShell>
  )
}