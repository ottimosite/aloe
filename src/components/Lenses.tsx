import { Badge, Callout, Panel, PanelMeta, PanelNumber, SectionHeading } from '@ottimo/components'
import type { PanelAccent } from '@ottimo/components'
import { lenses } from '../content'

const accents: PanelAccent[] = ['leaf', 'lime', 'amber', 'green', 'blossom']

// The five live lenses, one treatment everywhere they appear, with
// Experience subordinate and unnumbered below the grid. Content and
// composition live here; the panels/badges are @ottimo/components UI.
export function Lenses() {
  return (
    <>
      <div className="grid five">
        {lenses.map((lens, index) => (
          <Panel accent={accents[index]} key={lens.title}>
            <PanelMeta>
              <PanelNumber>{String(index + 1).padStart(2, '0')}</PanelNumber>
              <Badge appearance="site" tone="neutral">
                {lens.status}
              </Badge>
            </PanelMeta>
            <h3>{lens.title}</h3>
            <p>{lens.body}</p>
          </Panel>
        ))}
      </div>
      <Callout variant="planned" label="Planned — not measured yet">
        Experience is product direction. It is not measured in live audits and never contributes to a score.
      </Callout>
    </>
  )
}

export function LensesHeading() {
  return (
    <SectionHeading
      eyebrow="What we verify"
      title="Five lenses, measured on every audit."
      copy="Every verification audits your client's site across these five areas in a real browser. If a lens cannot be measured, the report says so — it never fills the gap with a number."
    />
  )
}
