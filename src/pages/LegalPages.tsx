import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { legal } from '../content/legal'
import type { LegalPage, LegalSection, Segment } from '../content/legal'

function useLegalMetadata(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} — Aloe`
    const upsertMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, key)
        document.head.appendChild(meta)
      }
      meta.content = content
    }
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', `${title} — Aloe`)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    const canonicalUrl = new URL(window.location.pathname || '/', window.location.origin).toString()
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [title, description])
}

function renderSegment(segment: Segment, index: number): ReactNode {
  if (typeof segment === 'string') return segment
  if ('href' in segment) return <Link key={index} to={segment.href}>{segment.text}</Link>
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
  useLegalMetadata(page.metaTitle, page.description)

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

export function ContactPage() {
  useLegalMetadata(legal.contact.metaTitle, legal.contact.description)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [company, setCompany] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(
    () => new URLSearchParams(window.location.search).get('sent') === '1',
  )
  const [error, setError] = useState('')
  const form = legal.contact.form

  async function sendMessage(event: FormEvent) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setError('')
    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        name,
        email,
        message,
        company,
        'bot-field': '',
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
          <form className="panel contact-form" onSubmit={sendMessage}>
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
                maxLength={100}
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
                maxLength={254}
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
                minLength={10}
                maxLength={2000}
                rows={6}
                required
              />
            </p>
            <p aria-hidden="true" className="hidden-honeypot">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                value={company}
                onChange={(event) => setCompany(event.target.value)}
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