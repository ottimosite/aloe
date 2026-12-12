import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { Home } from './pages/Home'
import { Verification } from './pages/Verification'
import { Methodology } from './pages/Methodology'
import { Pricing } from './pages/Pricing'
import { SampleAudit } from './pages/SampleAudit'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <BrowserRouter>
      <SiteLayout>
        <Routes>
          <Route index element={<Home />} />
          <Route path="verification" element={<Verification />} />
          <Route path="methodology" element={<Methodology />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="sample" element={<SampleAudit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteLayout>
    </BrowserRouter>
  )
}