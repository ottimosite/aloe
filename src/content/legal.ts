import { accountUrl, signInUrl } from './site'

export type Segment =
  | string
  | { text: string; href: string }
  | { strong: string }
  | { code: string }

export interface LegalSection {
  title: string
  paragraphs: Segment[][]
}

export interface LegalPage {
  eyebrow: string
  metaTitle: string
  description: string
  heading: string
  intro: string
  sections: LegalSection[]
}

export interface ContactForm {
  sectionTitle: string
  nameLabel: string
  namePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  messageLabel: string
  messagePlaceholder: string
  button: string
  sending: string
  sent: string
  sentNote: Segment[]
}

export interface ContactPage {
  eyebrow: string
  metaTitle: string
  description: string
  heading: string
  intro: string
  form: ContactForm
  sections: LegalSection[]
}

export const legal = {
  lastUpdated: '12 December 2026',
  terms: {
    eyebrow: 'Terms of service',
    metaTitle: 'Terms of service',
    description:
      'The terms for using Ottimo: accounts, acceptable use, what audits do and do not promise, and how to end your account.',
    heading: 'The terms for using Ottimo.',
    intro:
      'Plain-language terms for the audit service. If anything here conflicts with what the product actually does, the product is right and these terms need fixing — tell us.',
    sections: [
      {
        title: '1. What Ottimo is',
        paragraphs: [
          [
            'Ottimo is a website audit service. You give it a publicly accessible website, it measures performance, search visibility, accessibility, AI readiness and technical quality in a live audit, and it explains what it found, with the evidence underneath.',
          ],
          ['Experience is part of the product direction but is not included in live audit results yet.'],
        ],
      },
      {
        title: '2. Your account',
        paragraphs: [
          [
            'You sign in with your email address. There is no password: we send a sign-in link to your address, and that link signs you in. Keep access to that address — anyone who can read its email can sign in as you.',
          ],
          [
            'You are responsible for what happens on your account. If you think someone else has access to it, change your email address from your ',
            { text: 'account page', href: accountUrl },
            ' or ',
            { text: 'contact support', href: '/contact' },
            '.',
          ],
        ],
      },
      {
        title: '3. Using Ottimo',
        paragraphs: [
          [
            'Only audit websites you have the right to audit. Do not use Ottimo to attack, probe or harm other systems, or to collect information about people without a lawful reason.',
          ],
          [
            'Ottimo analyses publicly accessible website evidence. Do not submit credentials, private URLs or anything you do not have the right to share.',
          ],
        ],
      },
      {
        title: '4. What audits do and do not promise',
        paragraphs: [
          [
            'An audit is a measurement, not a guarantee. It can identify conditions worth addressing, but it does not promise that rankings, traffic, conversions or revenue will improve.',
          ],
          [
            'Findings are evidence and explanation, not professional, legal or accessibility-compliance advice. Where a measurement cannot be made, Ottimo says so instead of inventing a number.',
          ],
        ],
      },
      {
        title: '5. Availability and changes',
        paragraphs: [
          [
            'Ottimo is in active development. Features may change, and the service may be unavailable at times without notice. Paid plans are monthly subscriptions listed on the ',
            { text: 'Pricing page', href: '/pricing' },
            '. Prices are in US dollars; if you are in the UK, you pay the equivalent in pounds. You can cancel from your ',
            { text: 'account page', href: accountUrl },
            ', and your plan stays active until the end of the current billing period, then returns to the free plan.',
          ],
          [
            'These terms may change. When they do, this page is updated with a new date, and continued use of Ottimo after a change means you accept the updated terms.',
          ],
        ],
      },
      {
        title: '6. Your data',
        paragraphs: [
          [
            'What we collect and why is described in the ',
            { text: 'Privacy notice', href: '/privacy' },
            '. You can export your data and delete your account at any time from your ',
            { text: 'account page', href: accountUrl },
            '.',
          ],
        ],
      },
      {
        title: '7. Ending your account',
        paragraphs: [
          [
            'You can delete your account from your ',
            { text: 'account page', href: accountUrl },
            '. Deletion removes your account, your workspace, its websites and its audits, and it cannot be undone — export your data first if you want to keep it.',
          ],
        ],
      },
      {
        title: '8. Contact',
        paragraphs: [['Questions about these terms: see the ', { text: 'contact page', href: '/contact' }, '.']],
      },
    ],
  },
  privacy: {
    eyebrow: 'Privacy notice',
    metaTitle: 'Privacy notice',
    description:
      'What Ottimo collects, why, where it is stored, how long it is kept, and how to export or delete it.',
    heading: 'What we collect, and why.',
    intro:
      'Ottimo collects the minimum it needs to sign you in and audit your websites. It does not track you, sell your data, or show advertising.',
    sections: [
      {
        title: 'What we collect',
        paragraphs: [
          [{ strong: 'Your email address' }, ' — to create your account, send sign-in links, and confirm an email change.'],
          [
            { strong: 'Contact messages' },
            ' — if you write to us through the contact form: your name if you give one, your email address, and your message.',
          ],
          [
            { strong: 'Website addresses you submit' },
            ' — the sites you ask Ottimo to audit.',
          ],
          [
            { strong: 'Audit results' },
            ' — the pages, resources, timings and findings the audit observes, and the actions you plan from them.',
          ],
          [
            { strong: 'Workspace and account records' },
            ' — the workspace your websites and audits belong to, and your account role.',
          ],
          [
            { strong: 'What we do not collect:' },
            ' no analytics, no tracking cookies, no advertising identifiers, and no information about how you use other websites.',
          ],
        ],
      },
      {
        title: 'Why we collect it',
        paragraphs: [
          [
            'Only to run the service: to sign you in, to audit the websites you submit, and to keep your workspace and its history available to you. We do not use your data for advertising, and we do not sell it.',
          ],
        ],
      },
      {
        title: 'Where it is stored',
        paragraphs: [
          [
            'Your account and audit data is stored with Supabase in the EU (eu-west-1). The site itself is hosted on Netlify. Those providers process your data only to run Ottimo; they do not receive it for any other purpose.',
          ],
        ],
      },
      {
        title: 'Cookies',
        paragraphs: [
          [
            'Ottimo uses one cookie: ',
            { code: 'ottimo_auth' },
            ', an HttpOnly session cookie that keeps you signed in. It is not used for tracking, and there are no marketing cookies.',
          ],
        ],
      },
      {
        title: 'How long we keep it',
        paragraphs: [
          [
            'Until you delete your account. Deleting your account removes your workspace, its websites, its audits and the account itself. There is no separate retention period after deletion.',
          ],
          [
            'Contact messages are kept only as long as needed to answer them, and deleted on request — write to us through the contact form to ask.',
          ],
        ],
      },
      {
        title: 'Your choices',
        paragraphs: [
          [
            'Export your data or delete your account at any time from your ',
            { text: 'account page', href: accountUrl },
            '. For anything else — a question about your data, or a correction — ',
            { text: 'contact support', href: '/contact' },
            '.',
          ],
        ],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    metaTitle: 'Contact',
    description: 'How to get help with Ottimo: send us a message, or use the self-service account page.',
    heading: 'Get help.',
    intro: 'Tell us what happened and we will get back to you at the address you give.',
    form: {
      sectionTitle: 'Send us a message',
      nameLabel: 'Your name',
      namePlaceholder: 'Ada Lovelace',
      emailLabel: 'Your email address',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'What happened',
      messagePlaceholder:
        'Tell us what happened, and — if it is about an audit — the website address involved.',
      button: 'Send message',
      sending: 'Sending…',
      sent: 'Thanks — your message is with us. We will get back to you at the address you gave.',
      sentNote: [
        'Most account tasks are self-service on your ',
        { text: 'account page', href: accountUrl },
        ' — change your email address, export your data, or delete your account there.',
      ],
    },
    sections: [
      {
        title: 'Before you write',
        paragraphs: [
          [
            { strong: 'Account, data or deletion:' },
            ' most of it is self-service on your ',
            { text: 'account page', href: accountUrl },
            ' — change your email address, export your data, or delete your account there.',
          ],
          [
            { strong: 'Sign-in problems:' },
            ' sign-in links last one hour and can only be used once; request a new link from the ',
            { text: 'sign-in page', href: signInUrl },
            '.',
          ],
        ],
      },
      {
        title: 'What Ottimo does',
        paragraphs: [
          [
            'The ',
            { text: 'methodology', href: '/methodology' },
            ' explains how audits work, and the ',
            { text: 'terms', href: '/terms' },
            ' and ',
            { text: 'privacy notice', href: '/privacy' },
            ' cover accounts and data.',
          ],
        ],
      },
    ],
  },
}