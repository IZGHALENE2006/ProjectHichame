import { mkdir, writeFile, stat, unlink } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// One-off asset preparation. Generated files are checked in; the normal build
// needs neither Sharp nor this tool. Originals are never changed.
const require = createRequire(import.meta.url)
const sharpPath = process.argv.indexOf('--sharp')
let sharp
try {
  sharp = require(sharpPath >= 0 ? path.resolve(process.argv[sharpPath + 1]) : 'sharp')
} catch {
  throw Error('Provide an existing Sharp installation with --sharp <path-to-sharp>. No production dependency is required.')
}
const root = fileURLToPath(new URL('../', import.meta.url))
const publicDirectory = path.join(root, 'public')
const outputDirectory = path.join(publicDirectory, 'optimized')
await mkdir(outputDirectory, { recursive: true })
const sources = [
  ['logo', '/logo.jpeg', [160, 320], 'photo'],
  ['accueil', '/photoAccueil.jpeg', [480, 768, 960], 'photo'],
  ['courant-fort', '/CourantFort.webp', [480, 960, 1536], 'diagram'],
  ['courant-faible', '/Courant Faible .webp', [480, 960, 1600], 'diagram'],
  ...[1, 2, 3, 4, 5].map(number => [`experience-${number}`, `/image_project_exprince/img${number}.png`, [480, 960], number < 4 ? 'diagram' : 'plan']),
  ['cover-photovoltaique', '/image_project_exprince/nw_image.jpeg', [480, 960], 'photo'],
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(number => [`experience-hangar-${number}`, `/imageProject2/${number}.jpeg`, [480, 960], number === 1 ? 'photo' : 'diagram']),
  ['cover-hangar', '/imageProject2/phto_card .jpeg', [480, 960], 'photo'],
  ['cover-eclairage', '/image_project3/photo_card.jpeg', [480, 960], 'photo'],
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(number => [`experience-eclairage-${number}`, `/image_project3/${number}.jpeg`, [480, 960], 'diagram']),
  ...[1, 2, 3, 4, 5, 6].map(number => [`structure-${number}`, `/images_Statique/img${number}.${number === 6 ? 'jpg' : 'png'}`, [480, 960], number === 6 ? 'photo' : 'plan']),
  ['thermique', '/images_Isolation thermique/img1.jpg', [390], 'photo'],
  ['thermique-nouveau', '/images_Isolation thermique/newphto.png', [480], 'photo'],
  ['acoustique', '/images_Isolation phonique et acoustique/img1.jpg', [390], 'photo'],
  ['acoustique-nouveau', '/images_Isolation phonique et acoustique/newimage.png', [], 'photo'],
]
const images = {}
const report = []
for (const [name, source, requestedWidths, kind] of sources) {
  const original = path.join(publicDirectory, source.slice(1))
  const metadata = await sharp(original).metadata()
  const widths = [...new Set([...requestedWidths.filter(width => width < metadata.width), ...(name === 'logo' ? [320] : [metadata.width])])].sort((a, b) => a - b)
  const candidates = []
  for (const width of widths) {
    const filename = `${name}-${width}.webp`
    const result = await sharp(original).resize({ width, withoutEnlargement: true }).webp(kind === 'plan' ? { lossless: true, effort: 6 } : { quality: kind === 'diagram' ? 92 : name === 'logo' ? 92 : 85, effort: 6 }).toBuffer()
    candidates.push({ src: `/optimized/${filename}`, width, bytes: result.length, buffer: result, filename })
  }
  const originalBytes = (await stat(original)).size
  if (name !== 'logo' && candidates.at(-1).bytes >= originalBytes) candidates[candidates.length - 1] = { src: encodeURI(source), width: metadata.width, bytes: originalBytes }
  // A lossless plan can be smaller at native size than after resampling. Never
  // advertise a smaller variant that costs more bytes than a sharper one.
  const variants = candidates.filter(variant => !candidates.some(other => other.width > variant.width && other.bytes <= variant.bytes))
  for (const variant of variants) if (variant.buffer) await writeFile(path.join(outputDirectory, variant.filename), variant.buffer)
  for (const width of widths) {
    const filename = `${name}-${width}.webp`
    if (!variants.some(variant => variant.filename === filename)) {
      try { await unlink(path.join(outputDirectory, filename)) } catch (error) { if (error.code !== 'ENOENT') throw error }
    }
  }
  const largest = variants.at(-1)
  images[source] = { src: largest.src, srcSet: variants.map(variant => `${variant.src} ${variant.width}w`).join(', '), width: metadata.width, height: metadata.height }
  if (name.startsWith('experience-') || name === 'cover-photovoltaique') {
    const filename = `${name}-thumb.webp`
    const thumbnail = await sharp(original).resize({ width: 240, withoutEnlargement: true }).webp({ quality: 85, effort: 6 }).toBuffer()
    await writeFile(path.join(outputDirectory, filename), thumbnail)
    images[source].thumbnail = `/optimized/${filename}`
  }
  report.push({ source, originalBytes, variants: variants.map(({ src, width, bytes }) => ({ src, width, bytes })) })
}
// Keep animated originals intact, with intrinsic dimensions available to React.
for (const source of ['/images_Statique/img7.gif', '/images_Statique/img8.gif']) {
  const metadata = await sharp(path.join(publicDirectory, source.slice(1)), { animated: true }).metadata()
  images[source] = { src: source, width: metadata.width, height: metadata.pageHeight ?? metadata.height }
}
const source = `// Generated by scripts/optimize-images.mjs. Keep originals for full-resolution zoom.\nexport interface OptimizedImageSource {\n  src: string\n  srcSet?: string\n  width: number\n  height: number\n  thumbnail?: string\n}\n\nexport const optimizedImages: Record<string, OptimizedImageSource> = ${JSON.stringify(images, null, 2)}\n\nexport function getOptimizedImage(src: string): OptimizedImageSource | undefined {\n  return optimizedImages[decodeURI(src)]\n}\n`
await writeFile(path.join(root, 'src/data/optimizedImages.ts'), source, 'utf8')
console.log(JSON.stringify(report, null, 2))
