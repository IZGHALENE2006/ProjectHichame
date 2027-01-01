import { useEffect, useRef } from 'react'
import './AnalyticsConsent.css'

type AnalyticsConsentProps = {
  consent: 'accepted' | 'rejected' | null
  open: boolean
  onAccept: () => void
  onReject: () => void
  onClose: () => void
}

function AnalyticsConsent({ consent, open, onAccept, onReject, onClose }: AnalyticsConsentProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (open) {
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      titleRef.current?.focus()
    }
  }, [open])

  if (consent !== null && !open) return null

  const choose = (callback: () => void) => {
    callback()
    if (open) triggerRef.current?.focus()
  }

  return (
    <section className="analytics-consent" aria-labelledby="analytics-consent-title" aria-describedby="analytics-consent-description">
      <div className="analytics-consent__content">
        <h2 ref={titleRef} id="analytics-consent-title" tabIndex={-1}>Votre choix concernant les cookies</h2>
        <p id="analytics-consent-description">
          Avec votre accord, Google Analytics mesure la fréquentation du site. Vous pouvez refuser ou modifier votre choix à tout moment depuis le pied de page.
        </p>
      </div>
      <div className="analytics-consent__actions">
        <button type="button" onClick={() => choose(onAccept)}>Accepter</button>
        <button type="button" onClick={() => choose(onReject)}>Refuser</button>
        {consent !== null && open && <button type="button" onClick={() => choose(onClose)}>Fermer</button>}
      </div>
    </section>
  )
}

export default AnalyticsConsent
