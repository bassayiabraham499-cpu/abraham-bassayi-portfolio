import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import HomePage from './pages/HomePage'
import RealEstateLead from './pages/projects/RealEstateLead'
import MultiChannelMessaging from './pages/projects/MultiChannelMessaging'
import MetaAdsReporting from './pages/projects/MetaAdsReporting'
import AdMindOS from './pages/projects/AdMindOS'
import LeadGenerationOutreach from './pages/projects/LeadGenerationOutreach'
import N8nSystemCaseStudy from './pages/projects/N8nSystemCaseStudy'
import { n8nSystems } from './data/n8nSystems'
import NotFound from './pages/NotFound'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (pathname === '/' && navigationType === 'POP' && !hash) {
      const saved = sessionStorage.getItem('portfolio_home_scroll')
      if (saved !== null) {
        const y = Number(saved)
        requestAnimationFrame(() => {
          setTimeout(() => {
            window.scrollTo({ top: y, behavior: 'auto' })
          }, 40)
        })
        return
      }
    }

    if (!hash) {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, navigationType])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/real-estate-lead-response" element={<RealEstateLead />} />
        <Route path="/projects/multi-channel-messaging" element={<MultiChannelMessaging />} />
        <Route path="/projects/meta-ads-reporting" element={<MetaAdsReporting />} />
        <Route path="/projects/admind-os" element={<AdMindOS />} />
        <Route path="/projects/lead-generation-outreach" element={<LeadGenerationOutreach />} />
        {n8nSystems.map(system => (
          <Route
            key={system.slug}
            path={`/projects/${system.slug}`}
            element={<N8nSystemCaseStudy slug={system.slug} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
