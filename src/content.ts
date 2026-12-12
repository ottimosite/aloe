import type { AuditIssue } from '@ottimo/contracts'

export const brand = {
  name: 'Aloe',
  description: 'Evidence-led website verification for small agencies.',
  footer:
    'Aloe is the public interface for Ottimo Performance Verification. Independent audits, prioritised findings and verification after the work.',
}

export const nav = [
  { href: '/verification', label: 'Verification' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/sample', label: 'Sample' },
]

export const lenses = [
  {
    title: 'Performance',
    body: 'Find the weight, rendering work and delay slowing a client site — and which resources are responsible, where the evidence supports it.',
    status: 'Live audit',
  },
  {
    title: 'Search visibility',
    body: 'Check that important pages can be discovered, understood and represented accurately by search systems.',
    status: 'Live audit',
  },
  {
    title: 'Accessibility',
    body: 'Identify barriers across keyboard use, structure, content and assistive technology — observations with evidence, not a compliance certificate.',
    status: 'Live audit',
  },
  {
    title: 'Technical quality',
    body: 'Surface the crawl, security, resource and implementation signals that can quietly undermine a site.',
    status: 'Live audit',
  },
  {
    title: 'AI readiness',
    body: 'Check whether what a client offers, and their policies, are stated clearly enough for AI systems to understand and cite accurately.',
    status: 'Live audit',
  },
]

export const process = [
  {
    title: 'Baseline',
    body: "Audit the client's site as it stands, in a real browser, and record what can actually be observed.",
  },
  {
    title: 'Prioritise',
    body: 'Connect evidence to impact and effort, so developers work on the right thing first.',
  },
  {
    title: 'Your fix',
    body: 'The agency implements the work, in its own workflow and with its own judgement.',
  },
  {
    title: 'Verify',
    body: 'Re-audit under comparable conditions and report what changed, finding by finding — including what could not be confirmed.',
  },
]

export const deliverables = [
  'A client-facing summary that leads with the most important observations.',
  'Priority findings with impact, effort and the evidence behind them.',
  'Affected pages, resources and technical context where available.',
  'A re-audit that states what is verified, what remains and what is unavailable.',
]

export const evidenceStates = [
  {
    label: 'Measured',
    title: 'Directly observed',
    body: 'The audit collected or calculated evidence that supports the statement.',
  },
  {
    label: 'Inferred',
    title: 'Derived from evidence',
    body: 'The conclusion is useful, but it is clearly an interpretation rather than a direct measurement.',
  },
  {
    label: 'Unavailable',
    title: 'Not safely observable',
    body: 'The evidence could not be obtained or retained, so absence is not presented as a zero.',
  },
]

export const improvementLoop = [
  {
    title: 'Discover',
    body: 'Capture what exists and what can actually be observed.',
  },
  {
    title: 'Understand',
    body: 'Explain why a finding matters and trace it back to its evidence.',
  },
  {
    title: 'Prioritise',
    body: 'Choose the next useful action using impact, effort, dependencies and confidence.',
  },
  {
    title: 'Verify',
    body: 'Re-audit under comparable conditions and report what changed, finding by finding.',
  },
]

export const findingAnatomy = [
  {
    title: 'What was observed?',
    body: 'State the concrete signal rather than starting with a recommendation.',
  },
  {
    title: 'Why does it matter?',
    body: 'Explain the relevance without claiming an outcome the evidence cannot prove.',
  },
  {
    title: 'What should happen next?',
    body: 'Turn the supported finding into a practical investigation or implementation step.',
  },
  {
    title: 'How can it be verified?',
    body: 'Define the evidence that should change when the work is complete.',
  },
]

export const faq = [
  {
    question: 'Who is this for?',
    answer:
      'Small agencies with clients of their own, including Shopify agencies. Aloe verifies client sites; the agency keeps the client relationship and does the implementation work.',
  },
  {
    question: 'Does Aloe need access to the client site?',
    answer:
      'The audit is designed around publicly accessible website evidence, so no admin access is needed to establish a baseline. Additional access should only be requested when a later step genuinely requires it.',
  },
  {
    question: 'Will Aloe give a single score?',
    answer:
      'The primary experience is evidence and prioritisation, not an opaque score. Where a score is useful, its methodology and evidence should be explainable.',
  },
  {
    question: 'Can an audit prove rankings or conversions will improve?',
    answer:
      'No. Technical observations can identify conditions worth addressing, but they do not by themselves prove future rankings, traffic, conversions or revenue.',
  },
  {
    question: 'What happens when something cannot be measured?',
    answer:
      'It should say so. Unavailable evidence is a valid result and is preferable to presenting an invented number as fact.',
  },
  {
    question: 'Is monitoring automated?',
    answer:
      'Not yet. Where monitoring is included, it is hands-on for now — regular re-audits and checks by a person — because scheduled audits are not built yet.',
  },
]

export const sampleIssues: AuditIssue[] = [
  {
    id: 'sample-lcp',
    category: 'performance',
    severity: 'high',
    title: 'Largest contentful paint is delayed by a render-blocking resource',
    summary:
      'The main content element waits on a stylesheet that blocks first paint.',
    impact:
      'Visitors may see a blank or incomplete page while the main content waits.',
    solution:
      'Inline or preload the critical CSS, defer non-critical styles, and re-measure the largest contentful paint.',
    effort: 'medium',
    priority: 82,
    status: 'open',
    affectedPages: ['/'],
    affectedResources: ['/assets/site.css'],
    evidenceCount: 3,
    confidence: 'high',
  },
  {
    id: 'sample-alt',
    category: 'accessibility',
    severity: 'medium',
    title: 'Interactive image lacks an accessible name',
    summary: 'A link containing an image has no usable text alternative.',
    impact: 'A screen-reader user may not understand where the link goes.',
    solution:
      'Add a concise alternative text or visually hidden label that describes the link destination.',
    effort: 'low',
    priority: 64,
    status: 'open',
    affectedPages: ['/about', '/services'],
    evidenceCount: 2,
    confidence: 'high',
  },
  {
    id: 'sample-h1',
    category: 'seo',
    severity: 'low',
    title: 'Page has multiple H1 elements',
    summary: 'The template renders more than one top-level heading.',
    impact: 'Heading structure is less clear for search and assistive technology.',
    solution:
      'Keep one descriptive H1 per page and move other section headings to H2/H3.',
    effort: 'low',
    priority: 41,
    status: 'open',
    affectedPages: ['/services'],
    evidenceCount: 1,
    confidence: 'medium',
  },
]