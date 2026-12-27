import { useEffect } from 'react'
import { getStructuredData, serializeStructuredData } from '../data/structuredData'
import { STRUCTURED_DATA_ID } from '../data/siteSeo'

export default function StructuredData({ pathname }: { pathname: string }) {
  useEffect(() => {
    // Also replace the graph included in the generated route HTML.
    document.head.querySelectorAll(`script[id="${STRUCTURED_DATA_ID}"]`).forEach((script) => script.remove())
    const graph = getStructuredData(pathname)
    if (!graph) return

    const script = document.createElement('script')
    script.id = STRUCTURED_DATA_ID
    script.type = 'application/ld+json'
    script.textContent = serializeStructuredData(graph)
    document.head.appendChild(script)
    return () => script.remove()
  }, [pathname])
  return null
}
