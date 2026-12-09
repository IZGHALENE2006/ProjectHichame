import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ServiceIcon from './ServiceIcon'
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
            <span className="services-intro__line"><span>Deux expertises.</span></span>{' '}
            <span className="services-intro__line services-intro__line--accent"><span>Une même exigence.</span></span>
          </h1>
          <p className="services-intro__description">
            Du génie civil au génie électrique, nous concevons des solutions
            techniques adaptées à la nature et aux ambitions de votre projet.
          </p>
          <span className="services-intro__rule" aria-hidden="true" />
        </header>

        <div className="service-choices">
          <div className="service-choice-wrap">
            <Link className="service-choice service-choice--link service-choice--civil" to="/services/civil" aria-label="Découvrir le service Génie civil">
              <div className="service-choice__image">
                <img src="/photoAccueil.jpeg" alt="Ingénieurs étudiant les plans sur un chantier de construction" width="960" height="640" />
                <span className="service-choice__label">Structures & bâtiment</span>
              </div>
              <div className="service-choice__body">
                <div className="service-choice__heading">
                  <span className="service-symbol"><ServiceIcon name="building" /></span>
                  <span className="service-choice__index" aria-hidden="true">01</span>
                </div>
                <h2>Génie civil</h2>
                <p>
                  Des études structurelles aux performances thermiques et acoustiques,
                  une approche globale de votre bâtiment.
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
                <img src="/CourantFort.webp" alt="Bâtiment et équipements de distribution électrique" width="1536" height="1024" />
                <span className="service-choice__label">Énergie & réseaux</span>
              </div>
              <div className="service-choice__body">
                <div className="service-choice__heading">
                  <span className="service-symbol"><ServiceIcon name="bolt" /></span>
                  <span className="service-choice__index" aria-hidden="true">02</span>
                </div>
                <h2>Génie électrique</h2>
                <p>
                  Des études complètes en courant fort et courant faible pour des
                  installations sûres, fiables et adaptées à vos besoins.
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
              <h2>Un projet, deux expertises ?</h2>
              <p>Échangeons sur vos besoins pour vous orienter vers les études adaptées.</p>
            </div>
          </div>
          <Link to="/contact">Parlons de votre projet <ServiceIcon name="arrow-right" /></Link>
        </div>
      </div>
    </section>
  )
}

export default NousServices

