import { Link } from 'react-router-dom'
import { plans } from '@ottimo/contracts'
import { startUrl } from '../content/site'
import { PageShell } from '../components/SiteLayout'

// Plan names, prices, taglines and inclusions come from @ottimo/contracts —
// never hard-coded here, so this page cannot drift from billing truth.
export function Pricing() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Pricing</p>
        <h1>Start with one site. Scale across clients.</h1>
        <p className="lede">
          Verification for agencies that need a repeatable baseline and a clearer handoff. Prices are in US
          dollars. Paid plans are not yet available to buy; Explore is open now.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={startUrl}>Start with your website</a>
          <Link className="btn btn-secondary" to="/what">See what verification covers</Link>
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
              {plan.priceUsdMonthly === 0 ? (
                <p className="price">Free</p>
              ) : (
                <p className="price">
                  ${plan.priceUsdMonthly}
                  <span className="price-period"> / month</span>
                </p>
              )}
              <ul className="check-list">
                {plan.inclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {plan.id === 'free' ? (
                <a className="btn btn-primary" href={startUrl}>
                  Start with your website
                </a>
              ) : (
                <button className="btn btn-secondary" type="button" disabled aria-disabled="true">
                  Not yet available to buy
                </button>
              )}
            </article>
          ))}
        </div>
        <p className="pricing-note">
          Audit attempts count towards the monthly allowance, including audits that fail or complete only some
          pages. The report says plainly when coverage is partial.
        </p>
        <p className="pricing-note">
          Improve and Partner are hands-on services, not just larger allowances: the diagnosis, action plan and
          monitoring are done by a person. A scope conversation confirms the client sites, monitoring
          expectations and what your agency owns after the work. The agency always does the implementation.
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
            <p>The agency owns the client work. Ottimo verifies it; it does not silently become the development team.</p>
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
          <a className="btn btn-primary" href={startUrl}>Start with your website</a>
          <Link className="btn btn-secondary" to="/methodology">Read the methodology</Link>
        </div>
      </section>
    </PageShell>
  )
}
