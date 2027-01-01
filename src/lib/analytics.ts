import { pageSeo } from '../data/pageSeo'

export type AnalyticsConsent = 'accepted' | 'rejected' | null

const measurementId = 'G-PQTP05SBXL'
const origin = 'https://ha-ingenieure.ma'
const storageKey = 'ha-analytics-consent'
const disableKey = `ga-disable-${measurementId}`

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [key: `ga-disable-${string}`]: boolean | undefined
}

let tagInserted = false
let tagLoaded = false
let initialized = false
let lastTrackedPath: string | null = null
let currentConsent: AnalyticsConsent = null

// Enable only after disabling all enhanced measurement and automatic event
// detection in GA4 and auditing the remote Google tag and connected destinations.
// Remote settings cannot be verified by this application.
export function isAnalyticsAvailable(): boolean {
  return typeof window !== 'undefined'
    && import.meta.env.PROD
    && import.meta.env.VITE_GA4_CONFIGURATION_VERIFIED === 'true'
    && window.location.protocol === 'https:'
    && window.location.hostname === 'ha-ingenieure.ma'
}

export function getStoredConsent(): AnalyticsConsent {
  try {
    const choice = window.localStorage.getItem(storageKey)
    return choice === 'accepted' || choice === 'rejected' ? choice : null
  } catch {
    return null
  }
}

export function saveConsent(choice: Exclude<AnalyticsConsent, null>): void {
  try {
    window.localStorage.setItem(storageKey, choice)
  } catch {
    // Consent still applies for this page even if storage is unavailable.
  }
}

function clearAnalyticsCookies(): void {
  const domains = ['', '; domain=ha-ingenieure.ma', '; domain=.ha-ingenieure.ma']
  const segments = window.location.pathname.split('/').filter(Boolean)
  const paths = ['/', ...segments.map((_, i) => `/${segments.slice(0, i + 1).join('/')}`)]

  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (name !== '_ga' && !name.startsWith('_ga_')) continue
    for (const domain of domains) {
      for (const path of paths) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}${domain}; SameSite=Lax; Secure`
      }
    }
  }
}

function canonicalPath(pathname: string): string | null {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  return Object.hasOwn(pageSeo, path) ? path : null
}

function pageParameters(path: string): Record<string, string | boolean> {
  return {
    page_location: `${origin}${path}`,
    page_title: `${pageSeo[path].title} | H&A Ingénieure`,
    page_referrer: '',
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  }
}

function initialize(path: string): void {
  const analyticsWindow = window as unknown as AnalyticsWindow
  analyticsWindow.dataLayer ??= []
  if (!analyticsWindow.gtag) {
    analyticsWindow.gtag = function (...args: unknown[]) {
      // Keep the same arguments-object format as Google's official snippet.
      void args
      analyticsWindow.dataLayer?.push(arguments)
    }
  }

  const gtag = analyticsWindow.gtag
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  // Apply safe page values before initializing the remote tag.
  gtag('set', pageParameters(path))
  gtag('js', new Date())
  gtag('config', measurementId, pageParameters(path))
  initialized = true

  if (!tagInserted) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtm.js?id=${measurementId}`
    script.referrerPolicy = 'no-referrer'
    script.addEventListener('load', () => { tagLoaded = true }, { once: true })
    script.addEventListener('error', () => {
      // A blocked or failed load must not replay old page views on retry.
      analyticsWindow.dataLayer?.splice(0)
      script.remove()
      tagInserted = false
      tagLoaded = false
      initialized = false
      lastTrackedPath = null
    }, { once: true })
    document.head.appendChild(script)
    tagInserted = true
  }
}

export function updateAnalytics(consent: AnalyticsConsent, pathname: string): void {
  const analyticsWindow = window as unknown as AnalyticsWindow
  const permitted = isAnalyticsAvailable() && consent === 'accepted'

  if (!permitted) {
    analyticsWindow[disableKey] = true
    if (initialized && !tagLoaded) {
      // Drop queued commands if consent is withdrawn while the script loads.
      analyticsWindow.dataLayer?.splice(0)
      initialized = false
    }
    if (currentConsent === 'accepted' || consent === 'rejected') clearAnalyticsCookies()
    currentConsent = consent
    lastTrackedPath = null
    return
  }

  const path = canonicalPath(pathname)
  if (!path) {
    analyticsWindow[disableKey] = true
    lastTrackedPath = null
    return
  }

  analyticsWindow[disableKey] = false
  if (!initialized) initialize(path)
  else if (currentConsent !== 'accepted') {
    analyticsWindow.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
  }
  currentConsent = consent

  if (lastTrackedPath !== path) {
    analyticsWindow.gtag?.('event', 'page_view', {
      ...pageParameters(path),
      send_to: measurementId,
    })
    lastTrackedPath = path
  }
}
