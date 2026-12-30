import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { build, createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = path.join(root, 'dist')
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])

const internalTemplate = await readFile(path.join(dist, 'index.html'), 'utf8')
const internalManifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))
if (!internalManifest['src/components/Home.tsx']?.isDynamicEntry) {
  throw Error('The internal build must defer Home before generating route-specific entries.')
}
// Only the measured Experiences entry defers Home. All other documents retain
// their original eager entry. Content-hashed assets share the same directory so
// unchanged libraries keep their existing URLs and cache across both entries.
// Preserve the first output, and do not duplicate public images in this pass.
const previousHomeBuild = process.env.HA_HOME_ENTRY_BUILD
try {
  process.env.HA_HOME_ENTRY_BUILD = '1'
  await build({ root, mode: 'production', build: { emptyOutDir: false, copyPublicDir: false } })
} finally {
  if (previousHomeBuild === undefined) delete process.env.HA_HOME_ENTRY_BUILD
  else process.env.HA_HOME_ENTRY_BUILD = previousHomeBuild
}
const homeTemplate = await readFile(path.join(dist, 'index.html'), 'utf8')
const homeManifest = JSON.parse(await readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))
if (homeManifest['src/components/Home.tsx']?.isDynamicEntry) throw Error('Home must retain its immediate component entry.')
await writeFile(path.join(dist, '.vite/internal-manifest.json'), JSON.stringify(internalManifest, null, 2))

// Vite already handles the project's TypeScript/TSX; no extra build dependency.
const server = await createServer({ root, appType: 'custom', server: { middlewareMode: true, watch: null } })
try {
  const { pageSeo } = await server.ssrLoadModule('/src/data/pageSeo.ts')
  const { resolvePageSeo, STRUCTURED_DATA_ID, ERROR_ROBOTS_ID } = await server.ssrLoadModule('/src/data/siteSeo.ts')
  const { getStructuredData, serializeStructuredData } = await server.ssrLoadModule('/src/data/structuredData.ts')
  const { renderNotFound } = await server.ssrLoadModule('/src/entry-not-found.tsx')
  const { getOptimizedImage } = await server.ssrLoadModule('/src/data/optimizedImages.ts')
  const pageModules = {
    '/services': 'src/components/NousServices.tsx',
    '/services/civil': 'src/components/serviceCivil.tsx',
    '/services/electrique': 'src/components/serviceElectrique.tsx',
    '/experiences': 'src/components/NousExp.tsx',
    '/contact': 'src/components/Contact.tsx',
    '/recrutement': 'src/components/Recrutement.tsx',
    '/404': 'src/components/NotFound.tsx',
  }
  function routeResources(route, template, manifest) {
    const links = new Set()
    const visited = new Set()
    function collect(key) {
      if (visited.has(key)) return
      visited.add(key)
      const chunk = manifest[key]
      if (!chunk) throw Error(`Missing route chunk in Vite manifest: ${key}`)
      if (!template.includes(`"/${chunk.file}"`)) links.add(`<link rel="modulepreload" href="/${escapeHtml(chunk.file)}" crossorigin />`)
      for (const css of chunk.css ?? []) if (!template.includes(`"/${css}"`)) links.add(`<link rel="stylesheet" href="/${escapeHtml(css)}" crossorigin />`)
      for (const dependency of chunk.imports ?? []) collect(dependency)
    }
    if (pageModules[route]) collect(pageModules[route])
    const image = getOptimizedImage(route === '/experiences' ? '/image_project_exprince/nw_image.jpeg' : '/photoAccueil.jpeg')
    if (route === '/' || route === '/contact' || route === '/experiences') {
      const sizes = route === '/experiences' ? '(min-width: 1336px) 392px, (min-width: 1024px) calc((100vw - 160px) / 3), (min-width: 768px) calc(50vw - 48px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)' : '100vw'
      const media = route === '/experiences' ? ' media="(min-width: 1024px)"' : ''
      links.add(`<link rel="preload" as="image" href="${escapeHtml(image.src)}" imagesrcset="${escapeHtml(image.srcSet)}" imagesizes="${escapeHtml(sizes)}" fetchpriority="high"${media} />`)
    }
    return [...links]
  }
  const appSource = await readFile(path.join(root, 'src/App.tsx'), 'utf8')
  const routes = [...appSource.matchAll(/<Route\s+path="([^"]+)"/g)].map(match => match[1]).filter(route => route !== '*')
  const seoRoutes = Object.keys(pageSeo)
  if (routes.length !== 7 || new Set(routes).size !== 7 || routes.some(route => !seoRoutes.includes(route)) || seoRoutes.length !== routes.length) {
    throw Error('Public routes and pageSeo must describe the same seven routes before enabling static 404 handling.')
  }
  if (![homeTemplate, internalTemplate].every(template => template.includes('<div id="root"></div>'))) throw Error('Vite root HTML marker missing.')

  function documentFor(route, body = '') {
    const usesMeasuredEntry = route === '/experiences'
    const template = usesMeasuredEntry ? internalTemplate : homeTemplate
    const manifest = usesMeasuredEntry ? internalManifest : homeManifest
    const { page, canonical, isKnownPage } = resolvePageSeo(route)
    const graph = getStructuredData(route)
    const extraHead = [
      ...routeResources(route, template, manifest),
      canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : '',
      !isKnownPage ? `<meta id="${ERROR_ROBOTS_ID}" name="robots" content="noindex, follow" />` : '',
      graph ? `<script id="${STRUCTURED_DATA_ID}" type="application/ld+json">${serializeStructuredData(graph)}</script>` : '',
    ].filter(Boolean).join('\n    ')
    return template
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)} | H&amp;A Ingénieure</title>`)
      .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeHtml(page.description)}" />`)
      .replace('</head>', `    ${extraHead}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  }

  for (const route of routes) {
    const output = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
    await mkdir(path.dirname(output), { recursive: true })
    await writeFile(output, documentFor(route), 'utf8')
  }
  await writeFile(path.join(dist, '404.html'), documentFor('/404', renderNotFound()), 'utf8')

  // Preserve the source _redirects and any unrelated rules, but do not ship its
  // old catch-all 200 rewrite after all real route documents exist.
  const redirectsPath = path.join(dist, '_redirects')
  try {
    const redirects = await readFile(redirectsPath, 'utf8')
    const cleaned = redirects.split(/\r?\n/).filter(line => !/^\s*\/\*\s+\/index\.html\s+200\s*(?:#.*)?$/.test(line)).join('\n')
    await writeFile(redirectsPath, cleaned, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  console.log(`Generated ${routes.length} route HTML documents + 404.html; static heads reuse validated SEO/JSON-LD data.`)
} finally {
  await server.close()
}
