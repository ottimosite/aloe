import { Link } from 'react-router-dom'
import {
  ButtonLink,
  ButtonRow,
  Callout,
  CtaBand,
  DeliverableList,
  PageIntro,
  PageShell,
  Panel,
  ProcessSteps,
  SectionHeading,
  siteButtonClassName,
} from '@ottimo/components'
import { deliverables, process } from '../content'
import { startUrl } from '../content/site'
import { Lenses, LensesHeading } from '../components/Lenses'

export function Verification() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Ottimo Performance Verification"
        title="Independent verification for your clients' sites."
        lede="A regular, done-for-you service for small agencies: we baseline your client's site in a real browser, prioritise the fixes, and support verifying the result after your work, within your audit allowance. Live audits measure performance, search visibility, accessibility, AI readiness and technical quality; experience is planned and is not included in live results yet."
      >
        <ButtonRow>
          <ButtonLink href={startUrl}>Start with your website</ButtonLink>
          <Link className={siteButtonClassName({ variant: 'secondary' })} to="/methodology">
            Read the methodology
          </Link>
        </ButtonRow>
      </PageIntro>

      <section className="section">
        <LensesHeading />
        <Lenses />
      </section>

      <section className="section section-tinted">
        <SectionHeading eyebrow="Process" title="Baseline, prioritise, fix, verify." />
        <ProcessSteps steps={process} />
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Deliverables"
          title="The report is built for the next conversation."
          layout="split"
          copy="You receive a summary you can share, findings that support the summary, and a verification path for the work."
        />
        <DeliverableList items={deliverables} columns={2} />
      </section>

      <section className="section section-dark">
        <SectionHeading
          eyebrow="Boundaries"
          title="What an audit should not pretend to prove."
          tone="dark"
        />
        <div className="grid three">
          <Panel tone="dark">
            <h3>Not a single score</h3>
            <p>A summary may be included, but it should be explainable and secondary to the evidence.</p>
          </Panel>
          <Panel tone="dark">
            <h3>Not a guarantee of rankings or conversions</h3>
            <p>Technical observations identify conditions worth addressing; they do not prove future outcomes.</p>
          </Panel>
          <Panel tone="dark">
            <h3>Not a compliance certificate</h3>
            <p>Accessibility findings support review and remediation. They are not a legal or conformance determination.</p>
          </Panel>
        </div>
        <Callout variant="boundary">
          AI readiness is not a visibility promise. It checks whether what your client offers is stated clearly
          enough for AI systems to understand; it cannot guarantee citation or ranking in AI answers.
        </Callout>
      </section>

      <CtaBand eyebrow="Start" title="Review one client site under a clear method.">
        <ButtonRow>
          <ButtonLink href={startUrl}>Start with your website</ButtonLink>
          <Link className={siteButtonClassName({ variant: 'secondary' })} to="/pricing">
            See pricing
          </Link>
        </ButtonRow>
      </CtaBand>
    </PageShell>
  )
}
