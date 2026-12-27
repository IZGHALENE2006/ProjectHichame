import { useEffect } from 'react'
import type { RefObject } from 'react'
import { getOptimizedImage } from '../data/optimizedImages'

// Warm only the display variants, after the visible frame has loaded. Full
// resolution originals remain reserved for an explicit gallery zoom.
export function useAdjacentImagePreload(
  images: readonly { src: string }[],
  index: number,
  sizes: string,
  enabled: boolean,
  frame: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (!enabled || images.length < 2 || connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType ?? '')) return
    let idle = 0
    let timer = 0
    const preload = () => {
      for (const step of [-1, 1]) {
        const source = images[(index + step + images.length) % images.length].src
        const variant = getOptimizedImage(source)
        const image = new Image()
        image.decoding = 'async'
        image.fetchPriority = 'low'
        if (variant?.srcSet) {
          image.sizes = sizes
          image.srcset = variant.srcSet
        }
        image.src = variant?.src ?? source
      }
    }
    const schedule = () => {
      if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(preload, { timeout: 2000 })
      else timer = window.setTimeout(preload, 1000)
    }
    const current = frame.current?.querySelector('img')
    if (current && !current.complete) current.addEventListener('load', schedule, { once: true })
    else schedule()
    return () => {
      current?.removeEventListener('load', schedule)
      if (idle) window.cancelIdleCallback(idle)
      window.clearTimeout(timer)
    }
  }, [images, index, sizes, enabled, frame])
}
