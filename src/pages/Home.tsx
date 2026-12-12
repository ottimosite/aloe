import { Link } from 'react-router-dom'
import {
  Badge,
  ButtonLink,
  ButtonRow,
  CheckList,
  CtaBand,
  DeliverableList,
  FaqList,
  HeroCard,
  HeroCopy,
  PageShell,
  Panel,
  PanelNumber,
  ProcessSteps,
  SectionHeading,
  TrustStrip,
  siteButtonClassName,
} from '@ottimo/components'
import { faq, process, deliverables } from '../content'
import { startUrl } from '../content/site'
import { Lenses, LensesHeading } from '../components/Lenses'

export function Home() {
  return (
    <PageShell>
      <section className="hero">
        <HeroCopy
          eyebrow="Ottimo Performance Verification — for agencies"
          title="Prove the work worked. For your clients, with evidence."
          lede="Ottimo is a done-for-you verification service for small agencies. We audit your client's site in a real browser, prioritise what to fix, then a re-audit after the work, within your audit allowance, can show the client what actually changed — performance, search, accessibility, AI readiness and technical quality, with measured, inferred and unavailable kept distinct."
          note="No admin access needed for a baseline. The agency keeps the client relationship and the implementation work."
        >
          <ButtonRow>
            <ButtonLink href={startUrl}>Start with your website</ButtonLink>
            <Link className={siteButtonClassName({ variant: 'secondary' })} to="/what">
              See how it works
            </Link>
          </ButtonRow>
        </HeroCopy>
        <HeroCard
          label="Audit scope"
          headStart={
            <Badge appearance="site" tone="neutral">
              Illustrative scope
            </Badge>
          }
          headEnd="Baseline before the fix"
          title="What gets verified"
          footStart="Five live lenses"
          footEnd="Report first, score second"
        >
          <CheckList
            items={[
              'Performance: weight, render work and delayed content',
              'Search visibility: discovery, titles, structure and clarity',
              'Accessibility: keyboard, structure and assistive technology',
              'Technical quality: security, crawl and resource signals',
              'AI readiness: whether what is offered is stated clearly enough to understand',
            ]}
          />
        </HeroCard>
      </section>

      <TrustStrip
        label="Principles"
        items={['Evidence-led', 'Independent', 'Client-ready', 'Verified, not assumed']}
      />

      <section className="section">
        <SectionHeading
          eyebrow="The problem"
          title="A single score hides the work."
          copy="A number can look reassuring while the real questions remain: what is slow, what is inaccessible, what is unclear, and what is simply unknown. Verification separates what was observed from what was inferred."
        />
        <div className="grid three">
          <Panel>
            <PanelNumber>01</PanelNumber>
            <h3>One number is not a report</h3>
            <p>Scores are useful summaries. Clients and developers need the specific evidence that explains the summary.</p>
          </Panel>
          <Panel>
            <PanelNumber>02</PanelNumber>
            <h3>Absence is not zero</h3>
            <p>If evidence could not be collected, the honest answer is unavailable — not a perfect score.</p>
          </Panel>
          <Panel>
            <PanelNumber>03</PanelNumber>
            <h3>The work belongs to the agency</h3>
            <p>A verification report should help a team act, not replace the judgement of the people who know the site.</p>
          </Panel>
        </div>
      </section>

      <section className="section section-tinted">
        <LensesHeading />
        <Lenses />
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="The loop"
          title="Baseline, prioritise, fix, verify."
          layout="split"
          copy="A baseline is only useful if it survives the work. The loop is designed to make the next audit comparable to the last."
        />
        <ProcessSteps steps={process} />
      </section>

      <section className="section section-dark">
        <SectionHeading
          eyebrow="What you receive"
          title="A report that supports action."
          layout="split"
          tone="dark"
          copy="The output is shaped around the next decision: what matters, what should happen next, and how to tell whether it worked."
        />
        <DeliverableList items={deliverables} tone="dark" />
        <ButtonRow>
          <Link className={siteButtonClassName()} to="/methodology">
            Read the methodology
          </Link>
          <Link className={siteButtonClassName({ variant: 'secondary', onDark: true })} to="/pricing">
            See pricing
          </Link>
        </ButtonRow>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Questions" title="What agencies ask before starting." />
        <FaqList items={faq} />
      </section>

      <CtaBand eyebrow="Start with one site" title="Give your next client a baseline worth keeping.">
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
