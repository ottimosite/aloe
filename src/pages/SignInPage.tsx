import { Link } from 'react-router-dom'
import {
  ButtonLink,
  ButtonRow,
  PageIntro,
  PageShell,
  ProcessSteps,
  SectionHeading,
  SiteNote,
  siteButtonClassName,
} from '@ottimo/components'
import { signInUrl, startUrl } from '../content/site'

export function SignInPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Sign in"
        title="Sign in to Ottimo."
        lede="Accounts and workspaces live in the Ottimo app. Start there with your website and email address, or sign in if you already have a workspace — no password either way, and the emailed link lasts one hour and can only be used once."
      >
        <ButtonRow>
          <ButtonLink href={startUrl}>Start with your website</ButtonLink>
          <ButtonLink href={signInUrl} variant="secondary">
            Sign in
          </ButtonLink>
        </ButtonRow>
        <SiteNote>You will continue on ottimo-site.netlify.app, where your workspace lives.</SiteNote>
      </PageIntro>

      <section className="section">
        <SectionHeading eyebrow="What happens next" title="One email, one link, then your workspace." />
        <ProcessSteps
          steps={[
            {
              title: 'Enter your website and email on the Ottimo app',
              body: 'Use the address you want to sign in with. There is no password to remember.',
            },
            {
              title: 'Open the sign-in link',
              body: 'The link arrives by email and can only be used once. If it expires, request a new one.',
            },
            {
              title: 'Continue to your Ottimo workspace',
              body: 'Your workspace, client sites and audit evidence live in the Ottimo app.',
            },
          ]}
        />
      </section>

      <section className="section section-tinted">
        <SectionHeading
          eyebrow="What happens in the app"
          title="Your workspace, your client sites, your evidence."
          layout="split"
          copy="In the app you add client websites, run audits, read the findings with their evidence, and re-audit after the work to verify what changed."
        />
        <ButtonRow>
          <ButtonLink href={startUrl}>Start with your website</ButtonLink>
          <Link className={siteButtonClassName({ variant: 'secondary' })} to="/local-setup">
            Read local setup
          </Link>
        </ButtonRow>
      </section>
    </PageShell>
  )
}
