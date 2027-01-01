import { Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import './App.css'
import StructuredData from './components/StructuredData'
import AnalyticsConsent from './components/AnalyticsConsent'
import { ERROR_ROBOTS_ID, resolvePageSeo } from './data/siteSeo'
import { getStoredConsent, isAnalyticsAvailable, saveConsent, updateAnalytics } from './lib/analytics'
import type { AnalyticsConsent as ConsentChoice } from './lib/analytics'
import { NousServices, ServiceElectrique, ServiceCivil, Recrutement, Contact, NousExp, NotFound } from './routes/lazyPages'

function App() {
  const { pathname, hash, key } = useLocation()
  const analyticsAvailable = isAnalyticsAvailable()
  const [analyticsConsent, setAnalyticsConsent] = useState<ConsentChoice>(() => analyticsAvailable ? getStoredConsent() : null)
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false)

  useEffect(() => {
    updateAnalytics(analyticsConsent, pathname)
  }, [analyticsConsent, pathname])

  useEffect(() => {
    if (!analyticsAvailable) return
    const syncConsent = (event: StorageEvent) => {
      if (event.key !== 'ha-analytics-consent' && event.key !== null) return
      const choice = getStoredConsent()
      updateAnalytics(choice, pathname)
      setAnalyticsConsent(choice)
    }
    window.addEventListener('storage', syncConsent)
    return () => window.removeEventListener('storage', syncConsent)
  }, [analyticsAvailable, pathname])

  function chooseConsent(choice: Exclude<ConsentChoice, null>) {
    saveConsent(choice)
    updateAnalytics(choice, pathname)
    setAnalyticsConsent(choice)
    setCookieSettingsOpen(false)
  }

  useEffect(() => {
    const { page, canonical: canonicalUrl, isKnownPage } = resolvePageSeo(pathname)

    document.title = `${page.title} | H&A Ingénieure`
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) meta.content = page.description

    const canonicalLinks = document.head.querySelectorAll<HTMLLinkElement>('link[rel~="canonical" i]')
    if (canonicalUrl) {
      const canonical = canonicalLinks[0] ?? document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = canonicalUrl
      if (!canonical.isConnected) document.head.appendChild(canonical)
      canonicalLinks.forEach((link) => { if (link !== canonical) link.remove() })
    } else {
      canonicalLinks.forEach((link) => link.remove())
    }

    const errorRobots = document.head.querySelectorAll<HTMLMetaElement>(`meta[id="${ERROR_ROBOTS_ID}"]`)
    errorRobots.forEach((meta) => meta.remove())
    if (!isKnownPage) {
      const robots = document.createElement('meta')
      robots.id = ERROR_ROBOTS_ID
      robots.name = 'robots'
      robots.content = 'noindex, follow'
      document.head.appendChild(robots)
    }
  }, [pathname])

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // A lazy route may commit after this effect. Wait for its own anchor rather
    // than scrolling an old page, and cancel all work on the next navigation.
    let frame = 0
    let timeout = 0
    let targetId = hash.slice(1)
    try { targetId = decodeURIComponent(targetId) } catch { /* Keep malformed hashes harmless. */ }
    const observer = new MutationObserver(findAnchor)
    function findAnchor() {
      const route = document.querySelector<HTMLElement>('[data-route-content]')
      const target = document.getElementById(targetId)
      if (route?.dataset.routeContent !== pathname || !target || !route.contains(target)) return
      observer.disconnect()
      window.clearTimeout(timeout)
      frame = window.requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'instant' }))
    }
    observer.observe(document.getElementById('accueil')!, { childList: true, subtree: true })
    timeout = window.setTimeout(() => observer.disconnect(), 10000)
    findAnchor()
    return () => {
      observer.disconnect()
      window.clearTimeout(timeout)
      window.cancelAnimationFrame(frame)
    }
  }, [pathname, hash, key])

  return (
    <>
      <StructuredData pathname={pathname} />
      <Navbar />
      <Toaster
        position="bottom-right"
        richColors
        closeButton
        toastOptions={{ duration: 6000, style: { fontFamily: 'inherit', fontSize: '13px' } }}
      />
      <main id="accueil">
        <Suspense fallback={
          <div role="status" aria-live="polite" className="grid min-h-[65svh] place-items-center px-5 text-sm text-slate-600">Chargement de la page…</div>
        }>
          <div data-route-content={pathname}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<NousServices />} />
              <Route path="/services/electrique" element={<ServiceElectrique />} />
              <Route path="/services/civil" element={<ServiceCivil />} />
              <Route path="/recrutement" element={<Recrutement />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/experiences" element={<NousExp />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <Footer onCookieSettings={analyticsAvailable ? () => setCookieSettingsOpen(true) : undefined} />
      {analyticsAvailable && <AnalyticsConsent consent={analyticsConsent} open={cookieSettingsOpen} onAccept={() => chooseConsent('accepted')} onReject={() => chooseConsent('rejected')} onClose={() => setCookieSettingsOpen(false)} />}
    </>
  )
}

export default App

