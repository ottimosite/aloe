import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { Home } from './pages/Home'
import { Verification } from './pages/Verification'
import { Methodology } from './pages/Methodology'
import { Pricing } from './pages/Pricing'
import { SampleAudit } from './pages/SampleAudit'
import { LocalSetupPage } from './pages/LocalSetupPage'
import { SignInPage } from './pages/SignInPage'
import { ContactPage, PrivacyPage, TermsPage } from './pages/LegalPages'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <BrowserRouter>
      <SiteLayout>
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
          <Route path="sample" element={<SampleAudit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  )
}