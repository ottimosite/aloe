import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { metaForPath } from './content/routes'
import { Home } from './pages/Home'
import { Verification } from './pages/Verification'
import { Methodology } from './pages/Methodology'
import { Pricing } from './pages/Pricing'
import { LocalSetupPage } from './pages/LocalSetupPage'
import { SignInPage } from './pages/SignInPage'
import { ContactPage, PrivacyPage, TermsPage } from './pages/LegalPages'
import { NotFound } from './pages/NotFound'

// Prerendered HTML already carries the right title/meta for the first
// paint; this keeps them correct on in-app navigation.
function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = metaForPath(pathname)
    document.title = meta.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = meta.description
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (ogTitle) ogTitle.content = meta.title
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (ogDescription) ogDescription.content = meta.description
  }, [pathname])

  return null
}

export function AppRoutes() {
  return (
    <SiteLayout>
      <RouteMetadata />
      <Routes>
        <Route index element={<Home />} />
        <Route path="what" element={<Verification />} />
        <Route path="verification" element={<Verification />} />
        <Route path="local-setup" element={<LocalSetupPage />} />
        <Route path="methodology" element={<Methodology />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="signin" element={<SignInPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteLayout>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
