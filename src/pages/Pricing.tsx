import { Link } from 'react-router-dom'
import { plans } from '@ottimo/contracts'
import {
  ButtonLink,
  ButtonRow,
  CtaBand,
  PageIntro,
  PageShell,
  Panel,
  PriceCard,
  SectionHeading,
  SiteButton,
  SiteNoteCopy,
  siteButtonClassName,
} from '@ottimo/components'
import { startUrl } from '../content/site'

// Plan names, prices, taglines and inclusions come from @ottimo/contracts —
// never hard-coded here, so this page cannot drift from billing truth.
export function Pricing() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Pricing"
        title="Start with one site. Scale across clients."
        lede="Verification for agencies that need a repeatable baseline and a clearer handoff. Prices are in US dollars. Paid plans are not yet available to buy; Explore is open now."
      >
        <ButtonRow>
          <ButtonLink href={startUrl}>Start with your website</ButtonLink>
          <Link className={siteButtonClassName({ variant: 'secondary' })} to="/what">
            See what verification covers
          </Link>
        </ButtonRow>
      </PageIntro>

      <section className="section">
        <div className="plan-grid">
          {plans.map((plan, index) => (
            <PriceCard
              key={plan.id}
              name={plan.name}
              tagline={plan.tagline}
              price={plan.priceUsdMonthly === 0 ? 'Free' : `$${plan.priceUsdMonthly}`}
              period={plan.priceUsdMonthly === 0 ? undefined : ' / month'}
              features={plan.inclusions}
              featured={index === 1}
            >
              {plan.id === 'free' ? (
                <ButtonLink href={startUrl}>Start with your website</ButtonLink>
              ) : (
                <SiteButton variant="secondary" disabled aria-disabled="true">
                  Not yet available to buy
                </SiteButton>
              )}
            </PriceCard>
          ))}
        </div>
        <SiteNoteCopy>
          Audit attempts count towards the monthly allowance, including audits that fail or complete only some
          pages. The report says plainly when coverage is partial.
        </SiteNoteCopy>
        <SiteNoteCopy>
          Improve and Partner are hands-on services, not just larger allowances: the diagnosis, action plan and
          monitoring are done by a person. A scope conversation confirms the client sites, monitoring
          expectations and what your agency owns after the work. The agency always does the implementation.
        </SiteNoteCopy>
      </section>

      <section className="section section-dark">
        <SectionHeading eyebrow="What is not included" title="Clear scope matters." tone="dark" />
        <div className="grid three">
          <Panel tone="dark">
            <h3>Implementation</h3>
            <p>The agency owns the client work. Ottimo verifies it; it does not silently become the development team.</p>
          </Panel>
          <Panel tone="dark">
            <h3>Continuous scheduling</h3>
            <p>Monitoring is hands-on for now. Regular re-audits and checks are done by a person, not a scheduler.</p>
          </Panel>
          <Panel tone="dark">
            <h3>Guarantees about outcomes</h3>
            <p>Reports identify conditions and priorities; they do not guarantee rankings, conversions or revenue.</p>
          </Panel>
        </div>
      </section>

      <CtaBand eyebrow="Next step" title="Bring one site and a clear decision.">
        <ButtonRow>
          <ButtonLink href={startUrl}>Start with your website</ButtonLink>
          <Link className={siteButtonClassName({ variant: 'secondary' })} to="/methodology">
            Read the methodology
          </Link>
        </ButtonRow>
      </CtaBand>
    </PageShell>
  )
}
