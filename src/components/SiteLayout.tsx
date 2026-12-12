import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SiteFooter, SiteFrame, SiteHeader } from '@ottimo/components'
import { brand, nav } from '../content'
import { startUrl } from '../content/site'

// Composition only: UI (header, footer, skip link, mark, buttons) is
// owned by @ottimo/components; this file supplies Ottimo's content,
// routes and router link elements.
const footerLinks = [
  { href: '/what', label: 'What Ottimo does' },
  { href: '/local-setup', label: 'Local setup' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/signin', label: 'Sign in' },
  { href: '/methodology', label: 'Methodology' },
  { href: '/terms', label: 'Terms' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
]

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <SiteFrame
      className="site"
      header={
        <SiteHeader
          brandName={brand.name}
          navItems={nav}
          cta={{ href: startUrl, label: 'Start with your website' }}
          renderBrandLink={({ href, className, children: brandMark }) => (
            <Link key={href} className={className} to={href} aria-label="Ottimo home">
              {brandMark}
            </Link>
          )}
          renderNavLink={({ href, label, className }) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) => (isActive ? `${className} is-active` : className)}
            >
              {label}
            </NavLink>
          )}
        />
      }
      footer={
        <SiteFooter
          brandName={brand.name}
          copy={brand.footer}
          links={footerLinks}
          bottomLines={[
            'Independent verification for agencies.',
            'Measured, inferred, unavailable — kept distinct.',
          ]}
          renderLink={({ href, label }) => (
            <Link key={href} to={href}>
              {label}
            </Link>
          )}
        />
      }
    >
      {children}
    </SiteFrame>
  )
}
