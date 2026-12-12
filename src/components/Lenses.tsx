import { Badge } from '@ottimo/components'
import { lenses } from '../content'

// The five live lenses, one treatment everywhere they appear, with
// Experience subordinate and unnumbered below the grid.
export function Lenses() {
  return (
    <>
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
      <div className="planned-line">
        <span className="planned-label">Planned — not measured yet</span>
        <p>
          Experience is product direction. It is not measured in live audits and never contributes to a score.
        </p>
      </div>
    </>
  )
}

export function LensesHeading() {
  return (
    <div className="section-heading">
      <p className="eyebrow">What we verify</p>
      <h2>Five lenses, measured on every audit.</h2>
      <p className="section-copy">
        Every verification audits your client's site across these five areas in a real browser. If a lens
        cannot be measured, the report says so — it never fills the gap with a number.
      </p>
    </div>
  )
}
