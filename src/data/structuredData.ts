import { pageSeo } from './pageSeo'
import { civilServices } from './civilServices'
import { normalizePathname, SITE_URL } from './siteSeo'

type SchemaNode = { '@type': string; '@id'?: string; [key: string]: unknown }
export type StructuredDataGraph = {
  '@context': 'https://schema.org'
  '@graph': SchemaNode[]
}

const organizationId = `${SITE_URL}/#organization`
const websiteId = `${SITE_URL}/#website`
const pageNames: Record<string, string> = {
  '/': 'Accueil',
  '/services': 'Nos services',
  '/services/civil': 'Génie civil',
  '/services/electrique': 'Génie électrique',
  '/experiences': 'Nos réalisations',
  '/contact': 'Contact',
  '/recrutement': 'Recrutement',
}

function breadcrumbs(path: string): SchemaNode {
  const paths = ['/', ...(['/services/civil', '/services/electrique'].includes(path) ? ['/services'] : []), path]
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${path}#breadcrumb`,
    itemListElement: paths.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: pageNames[item],
      item: `${SITE_URL}${item}`,
    })),
  }
}

export function getStructuredData(pathname: string): StructuredDataGraph | null {
  const path = normalizePathname(pathname)
  if (!Object.hasOwn(pageSeo, path)) return null

  const seo = pageSeo[path]
  const graph: SchemaNode[] = []
  if (path === '/') {
    graph.push({
      '@type': 'Organization',
      '@id': organizationId,
      name: 'H&A Ingénieure',
      url: `${SITE_URL}/`,
      description: 'Bureau d’études techniques en génie civil et électrique basé à Témara, au Maroc.',
      logo: `${SITE_URL}/logo.jpeg`,
      address: { '@type': 'PostalAddress', addressLocality: 'Témara', addressCountry: 'MA' },
    }, {
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'H&A Ingénieure',
      url: `${SITE_URL}/`,
      inLanguage: 'fr',
      publisher: { '@id': organizationId },
    })
  } else {
    graph.push(breadcrumbs(path))
  }

  if (path === '/services/civil' || path === '/services/electrique') {
    graph.push({
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: path === '/services/civil' ? 'Études de génie civil' : 'Études électriques du bâtiment',
      serviceType: path === '/services/civil'
        ? civilServices.map((service) => service.title)
        : ['Études en courant fort (CFO)', 'Études en courant faible (CFA)'],
      description: seo.description,
      url: `${SITE_URL}${path}`,
      provider: { '@id': organizationId },
      areaServed: { '@type': 'Country', name: 'Maroc' },
    })
  }

  if (path === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact#webpage`,
      name: seo.title,
      description: seo.description,
      url: `${SITE_URL}/contact`,
      inLanguage: 'fr',
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      breadcrumb: { '@id': `${SITE_URL}/contact#breadcrumb` },
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function serializeStructuredData(value: StructuredDataGraph): string {
  return JSON.stringify(value)
    .replace(/&/g, '\\u0026')
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}
