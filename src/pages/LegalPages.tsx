import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { legal } from '../content/legal'
import type { LegalPage, LegalSection, Segment } from '../content/legal'

function renderSegment(segment: Segment, index: number): ReactNode {
  if (typeof segment === 'string') return segment
  if ('href' in segment) {
    // External links (the Ottimo app) are plain anchors; internal routes
    // go through the router.
    return segment.href.startsWith('http') ? (
      <a key={index} href={segment.href}>
        {segment.text}
      </a>
    ) : (
      <Link key={index} to={segment.href}>
        {segment.text}
      </Link>
    )
  }
  if ('strong' in segment) return <strong key={index}>{segment.strong}</strong>
  return <code key={index}>{segment.code}</code>
}

function renderParagraph(segments: Segment[], index: number) {
  return <p key={index}>{segments.map(renderSegment)}</p>
}

function LegalHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <div className="page-head legal-hero">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lede">{intro}</p>
    </div>
  )
}

function LegalSectionBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section legal-section">
      <div className="section-heading">
        <h2>{title}</h2>
      </div>
      <div className="legal-body">{children}</div>
    </section>
  )
}

function LegalSections({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <LegalSectionBlock key={section.title} title={section.title}>
          {section.paragraphs.map(renderParagraph)}
        </LegalSectionBlock>
      ))}
    </>
  )
}

function LegalShell({ page }: { page: LegalPage }) {
  return (
    <div className="page-shell">
      <LegalHero eyebrow={page.eyebrow} title={page.heading} intro={page.intro} />
      <p className="muted-updated">Last updated: {legal.lastUpdated}</p>
      <LegalSections sections={page.sections} />
    </div>
  )
}

export function TermsPage() {
  return <LegalShell page={legal.terms} />
}

export function PrivacyPage() {
  return <LegalShell page={legal.privacy} />
}

const NAME_MAX = 100
const EMAIL_MAX = 254
const MESSAGE_MIN = 10
const MESSAGE_MAX = 2000

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  // Honeypot: declared as "bot-field" in the static Netlify form in
  // index.html and sent under exactly that name. Humans never see or
  // fill it; Netlify discards submissions where it is non-empty.
  const [botField, setBotField] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(() => searchParams.get('sent') === '1')
  const [error, setError] = useState('')
  const form = legal.contact.form

  function validate(): string {
    if (!name.trim()) return 'Please give your name.'
    if (name.trim().length > NAME_MAX) return `Your name must be ${NAME_MAX} characters or fewer.`
    if (!email.trim()) return 'Please give your email address.'
    if (email.trim().length > EMAIL_MAX || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please give a valid email address.'
    }
    if (message.trim().length < MESSAGE_MIN) {
      return `Please write a little more — at least ${MESSAGE_MIN} characters.`
    }
    if (message.length > MESSAGE_MAX) return `Your message must be ${MESSAGE_MAX} characters or fewer.`
    return ''
  }

  async function sendMessage(event: FormEvent) {
    event.preventDefault()
    if (sending) return
    const problem = validate()
    if (problem) {
      setError(problem)
      return
    }
    setSending(true)
    setError('')
    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        'bot-field': botField,
      })
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!response.ok) throw new Error('Message could not be sent.')
      setSent(true)
      setSending(false)
    } catch {
      setError('Your message could not be sent. Please try again later.')
      setSending(false)
    }
  }

  return (
    <div className="page-shell">
      <LegalHero
        eyebrow={legal.contact.eyebrow}
        title={legal.contact.heading}
        intro={legal.contact.intro}
      />
      <p className="muted-updated">Last updated: {legal.lastUpdated}</p>

      <section className="section legal-section">
        <div className="section-heading">
          <h2>{form.sectionTitle}</h2>
        </div>
        {sent ? (
          <div className="panel contact-success" role="status">
            <p>{form.sent}</p>
            <p className="muted">{form.sentNote.map(renderSegment)}</p>
          </div>
        ) : (
          <form
            className="panel contact-form"
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={sendMessage}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p>
              <label htmlFor="contact-name">{form.nameLabel}</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={form.namePlaceholder}
                maxLength={NAME_MAX}
                required
              />
            </p>
            <p>
              <label htmlFor="contact-email">{form.emailLabel}</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError('')
                }}
                placeholder={form.emailPlaceholder}
                maxLength={EMAIL_MAX}
                required
              />
            </p>
            <p>
              <label htmlFor="contact-message">{form.messageLabel}</label>
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={form.messagePlaceholder}
                minLength={MESSAGE_MIN}
                maxLength={MESSAGE_MAX}
                rows={6}
                required
              />
            </p>
            <p aria-hidden="true" className="hidden-honeypot">
              <label htmlFor="contact-bot-field">Leave this field empty</label>
              <input
                id="contact-bot-field"
                name="bot-field"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                value={botField}
                onChange={(event) => setBotField(event.target.value)}
              />
            </p>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <p>
              <button className="btn btn-primary" type="submit" disabled={sending}>
                {sending ? form.sending : form.button}
              </button>
            </p>
          </form>
        )}
      </section>

      <LegalSections sections={legal.contact.sections} />
    </div>
  )
}
