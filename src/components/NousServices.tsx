import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ServiceIcon from './ServiceIcon'
import OptimizedImage from './OptimizedImage'
import './Services.css'

gsap.registerPlugin(ScrollTrigger)

function NousServices() {
  const page = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'opacity,transform' } })
        .from('.services-intro .services-eyebrow', { y: 14, opacity: 0, duration: 0.6 })
        .from('.services-intro__line > span', { yPercent: 115, duration: 0.9, stagger: 0.12 }, '-=0.35')
        .from('.services-intro__description', { y: 18, opacity: 0, duration: 0.7 }, '-=0.55')
        .from('.services-intro__rule', { scaleX: 0, duration: 0.8 }, '-=0.5')

      gsap.utils.toArray<HTMLElement>('.service-choice-wrap', page.current).forEach((card, index) => {
        gsap.from(card, {
          y: 48, opacity: 0, duration: 0.9, ease: 'power3.out',
          delay: window.matchMedia('(min-width: 681px)').matches ? index * 0.14 : 0,
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        })
      })
      gsap.from('.services-assistance', {
        y: 20, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'opacity,transform',
        scrollTrigger: { trigger: '.services-assistance', start: 'top 95%', once: true },
      })
    }, page)
    return () => media.revert()
  }, [])

  return (
    <section ref={page} className="services-page" aria-labelledby="services-title">
      <div className="services-container">
        <header className="services-intro">
          <p className="services-eyebrow">Nos domaines d’expertise</p>
          <h1 id="services-title">
            <span className="services-intro__line"><span>Études techniques</span></span>{' '}
            <span className="services-intro__line services-intro__line--accent"><span>pour votre bâtiment.</span></span>
          </h1>
          <p className="services-intro__description">
            Construction, rénovation ou agrandissement : notre bureau d’études techniques
            accompagne les particuliers et les entreprises au Maroc en génie civil et électrique.
          </p>
          <span className="services-intro__rule" aria-hidden="true" />
        </header>

        <div className="service-choices">
          <div className="service-choice-wrap">
            <Link className="service-choice service-choice--link service-choice--civil" to="/services/civil" aria-label="Découvrir le service Génie civil">
              <div className="service-choice__image">
                <OptimizedImage src="/photoAccueil.jpeg" alt="Ingénieurs étudiant les plans sur un chantier de construction" width="960" height="640" sizes="(min-width: 1336px) 605px, (min-width: 681px) calc(50vw - 48px), calc(100vw - 40px)" />
                <span className="service-choice__label">Structures & bâtiment</span>
              </div>
              <div className="service-choice__body">
                <div className="service-choice__heading">
                  <span className="service-symbol"><ServiceIcon name="building" /></span>
                  <span className="service-choice__index" aria-hidden="true">01</span>
                </div>
                <h2>Génie civil</h2>
                <p>
                  Pour une construction ou une surélévation, nous étudions la structure
                  du bâtiment et son isolation thermique et acoustique.
                </p>
                <ul className="service-tags" aria-label="Expertises en génie civil">
                  <li>Structures</li>
                  <li>Thermique</li>
                  <li>Acoustique</li>
                </ul>
                <div className="service-choice__footer">
                  <span>Explorer le génie civil</span>
                  <span className="service-choice__arrow"><ServiceIcon name="arrow-right" /></span>
                </div>
              </div>
            </Link>
          </div>

          <div className="service-choice-wrap">
            <Link className="service-choice service-choice--link service-choice--electric" to="/services/electrique" aria-label="Découvrir le service Génie électrique">
              <div className="service-choice__image">
                <OptimizedImage src="/CourantFort.webp" alt="Bâtiment et équipements de distribution électrique" width="1536" height="1024" sizes="(min-width: 1336px) 605px, (min-width: 681px) calc(50vw - 48px), calc(100vw - 40px)" />
                <span className="service-choice__label">Énergie & réseaux</span>
              </div>
              <div className="service-choice__body">
                <div className="service-choice__heading">
                  <span className="service-symbol"><ServiceIcon name="bolt" /></span>
                  <span className="service-choice__index" aria-hidden="true">02</span>
                </div>
                <h2>Génie électrique</h2>
                <p>
                  Nous réalisons les études en courant fort et courant faible :
                  bilan de puissance, distribution électrique et réseaux de communication.
                </p>
                <ul className="service-tags" aria-label="Expertises en génie électrique">
                  <li>Courant fort · CFO</li>
                  <li>Courant faible · CFA</li>
                </ul>
                <div className="service-choice__footer">
                  <span>Explorer le génie électrique</span>
                  <span className="service-choice__arrow"><ServiceIcon name="arrow-right" /></span>
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="services-assistance">
          <div className="services-assistance__copy">
            <span className="services-assistance__icon"><ServiceIcon name="drafting" /></span>
            <div>
              <h2>Besoin des deux études ?</h2>
              <p>Décrivez votre bâtiment et les travaux prévus pour définir les études à mener.</p>
            </div>
          </div>
          <Link to="/contact">Parlons de votre projet <ServiceIcon name="arrow-right" /></Link>
        </div>
      </div>
    </section>
  )
}

export default NousServices

