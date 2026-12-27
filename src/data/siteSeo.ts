import { pageSeo } from './pageSeo'

export const SITE_URL = 'https://ha-ingenieure.ma'
export const STRUCTURED_DATA_ID = 'ha-page-structured-data'
export const ERROR_ROBOTS_ID = 'ha-error-robots'

export function normalizePathname(pathname: string): string {
  return pathname.split(/[?#]/, 1)[0].toLowerCase().replace(/\/+$/, '') || '/'
}

export function resolvePageSeo(pathname: string) {
  const path = normalizePathname(pathname)
  const isKnownPage = Object.hasOwn(pageSeo, path)
  return {
    path,
    isKnownPage,
    page: isKnownPage ? pageSeo[path] : {
      title: 'Page introuvable',
      description: 'La page demandée est introuvable. Retrouvez les services de H&A Ingénieure depuis notre accueil.',
    },
    canonical: isKnownPage ? `${SITE_URL}${path}` : null,
  }
}
