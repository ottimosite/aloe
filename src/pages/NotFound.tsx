import { Link } from 'react-router-dom'
import { ButtonLink, ButtonRow, PageIntro, PageShell, siteButtonClassName } from '@ottimo/components'
import { startUrl } from '../content/site'

export function NotFound() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="404"
        title="That page is not here."
        lede="The link may be out of date. Use the navigation or go back to the overview."
      >
        <ButtonRow>
          <Link className={siteButtonClassName()} to="/">
            Go home
          </Link>
          <ButtonLink href={startUrl} variant="secondary">
            Start with your website
          </ButtonLink>
        </ButtonRow>
      </PageIntro>
    </PageShell>
  )
}
