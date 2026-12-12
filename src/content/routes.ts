export interface RouteMeta {
  path: string
  title: string
  description: string
}

// Per-route metadata. Used by the prerenderer (static HTML) and by the
// client router on in-app navigation, so the two cannot drift.
export const routeMeta: RouteMeta[] = [
  {
    path: '/',
    title: 'Ottimo — Audit your website and know what to fix next',
    description:
      "Ottimo audits your client's website in a real browser — performance, search, accessibility, AI readiness and technical quality — and shows what to fix first, with the evidence.",
  },
  {
    path: '/what',
    title: 'What Ottimo does | Ottimo',
    description:
      "A regular, done-for-you service for small agencies: we baseline your client's site in a real browser, prioritise the fixes, and support verifying the result after your work, within your audit allowance.",
  },
  {
    path: '/verification',
    title: 'What Ottimo does | Ottimo',
    description:
      "A regular, done-for-you service for small agencies: we baseline your client's site in a real browser, prioritise the fixes, and support verifying the result after your work, within your audit allowance.",
  },
  {
    path: '/methodology',
    title: 'Methodology | Ottimo',
    description:
      'How Ottimo verification handles evidence: measured, inferred and unavailable kept distinct, lab measurements in a real browser, and findings that state what would prove the fix.',
  },
  {
    path: '/local-setup',
    title: 'Run Ottimo locally — audit your live site without the hosted memory limit | Ottimo',
    description:
      "Clone Ottimo, run it on your own machine, and audit your live website with your computer's full memory. No hosted 1 GB ceiling, no production credentials, sign-in mail caught locally.",
  },
  {
    path: '/pricing',
    title: 'Pricing | Ottimo',
    description:
      'Verification for agencies that need a repeatable baseline and a clearer handoff. Prices are in US dollars. Paid plans are not yet available to buy; Explore is open now.',
  },
  {
    path: '/signin',
    title: 'Sign in | Ottimo',
    description:
      'Accounts and workspaces live in the Ottimo app. Start there with your website and email address, or sign in if you already have a workspace — no password either way.',
  },
  {
    path: '/terms',
    title: 'Terms of service | Ottimo',
    description:
      'The terms for using Ottimo: accounts, acceptable use, what audits do and do not promise, and how to end your account.',
  },
  {
    path: '/privacy',
    title: 'Privacy notice | Ottimo',
    description:
      'What Ottimo collects, why, where it is stored, how long it is kept, and how to export or delete it.',
  },
  {
    path: '/contact',
    title: 'Contact | Ottimo',
    description: 'How to get help with Ottimo: send us a message, or use the self-service account page.',
  },
]

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: 'Page not found | Ottimo',
  description: 'That page is not here. Use the navigation or go back to the overview.',
}

export function metaForPath(pathname: string): RouteMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return routeMeta.find((route) => route.path === clean) ?? notFoundMeta
}
