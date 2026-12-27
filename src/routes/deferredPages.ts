import { createElement, lazy } from 'react'
import type { ComponentType } from 'react'
import { normalizePathname } from '../data/siteSeo'

function deferredPage(loader: () => Promise<{ default: ComponentType }>) {
  let ready: ComponentType | undefined
  let request: ReturnType<typeof loader> | undefined
  const load = () => request ??= loader().then(module => {
    ready = module.default
    return module
  })
  const LazyPage = lazy(load)
  function Page() {
    return createElement(ready ?? LazyPage)
  }
  return { Page, load }
}

export const deferredPages = {
  services: deferredPage(() => import('../components/NousServices')),
  civil: deferredPage(() => import('../components/serviceCivil')),
  electrical: deferredPage(() => import('../components/serviceElectrique')),
  recruitment: deferredPage(() => import('../components/Recrutement')),
  contact: deferredPage(() => import('../components/Contact')),
  experiences: deferredPage(() => import('../components/NousExp')),
  notFound: deferredPage(() => import('../components/NotFound')),
}

const routePages: Record<string, typeof deferredPages.services> = {
  '/services': deferredPages.services,
  '/services/civil': deferredPages.civil,
  '/services/electrique': deferredPages.electrical,
  '/recrutement': deferredPages.recruitment,
  '/contact': deferredPages.contact,
  '/experiences': deferredPages.experiences,
}

export function prepareInitialPage(pathname: string) {
  const route = normalizePathname(pathname)
  // Home stays immediate. On direct secondary-page loads, prepare just that
  // route before mounting, so a temporary shell cannot move the footer or LCP.
  // Later client navigations still use React.lazy and the shared Suspense UI.
  return route === '/' ? undefined : (routePages[route] ?? deferredPages.notFound).load()
}
