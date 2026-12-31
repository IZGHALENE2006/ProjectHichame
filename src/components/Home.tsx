import './Home.css'

import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experienceProjects } from '../data/experienceProjects'
import ServiceIcon from './ServiceIcon'
import OptimizedImage from './OptimizedImage'

gsap.registerPlugin(ScrollTrigger)

function HighlightWords({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, index) => (
    /^\s+$/.test(part) ? part : <span className="home-hero__word" key={index}>{part}</span>
  ))
}

const cards = [
  {
    icon: 'drafting',
    title: 'Le bureau d’études',
    description:
      'Chez H&A Ingénieure, nos ingénieurs et projeteurs réalisent les études et les plans nécessaires à vos travaux.',
    items: [
      'Béton armé',
      'Charpente métallique',
      'Électricité (CFO / CFA)',
      'Assainissement, réseaux et voirie',
    ],
  },
  {
    icon: 'building',
    title: 'Types de bâtiments',
    description:
      'Nous étudions les constructions neuves et les transformations de bâtiments existants.',
    items: [
      'Habitations individuelles ou groupements d’habitations',
      'Immeubles de logements',
      'Immeubles de bureaux',
      'Bâtiments à usages industriels',
      'Équipements publics (écoles, hôpitaux, gymnases)',
    ],
  },
  {
    icon: 'users',
    title: 'Nos clients',
    description:
      'Nous travaillons avec les particuliers, les entreprises et les maîtres d’ouvrage publics, de la conception au suivi des travaux.',
    items: [
      'Particuliers',
      'Entreprises',
      'Fonds d’investissement privés',
      'Maîtres d’ouvrage publics',
      'Agences d’architecture et bureaux d’études',
    ],
  },
] as const

function Home() {
  const cardGrid = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLElement>(null)
  const projectSection = useRef<HTMLElement>(null)
  const specialtyText = useRef<HTMLSpanElement>(null)
  const featuredProject = experienceProjects[0]

  useLayoutEffect(() => {
    const section = hero.current
    const text = specialtyText.current
    if (!section || !text) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.home-hero__accent', {
        yPercent: 105, opacity: 0, duration: 0.9, delay: 0.2,
        ease: 'power3.out', clearProps: 'opacity,transform',
      })

      const typing = gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
      for (const word of ['Génie civil', 'Génie électrique']) {
        const progress = { letters: 0 }
        const write = () => { text.textContent = word.slice(0, Math.round(progress.letters)) }
        typing.fromTo(progress, { letters: 0 }, {
          letters: word.length, duration: word.length * 0.09,
          ease: 'none', onUpdate: write,
        }, '+=0.3')
        typing.to(progress, {
          letters: 0, duration: word.length * 0.045,
          ease: 'none', onUpdate: write,
        }, '+=2')
      }

      let inView = true
      const updatePlayback = () => {
        const paused = document.hidden || !inView
        typing.paused(paused)
        section.dataset.motionPaused = String(paused)
      }
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting
        updatePlayback()
      })
      observer.observe(section)
      document.addEventListener('visibilitychange', updatePlayback)
      updatePlayback()

      return () => {
        observer.disconnect()
        document.removeEventListener('visibilitychange', updatePlayback)
        delete section.dataset.motionPaused
        text.textContent = 'Génie civil'
      }
    }, section)
    return () => media.revert()
  }, [])

  useLayoutEffect(() => {
    if (!cardGrid.current) return
    const media = gsap.matchMedia()
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 801px)',
    }, (context) => {
      if (!context.conditions?.motion) return
      gsap.utils.toArray<HTMLElement>('.home-card-reveal', cardGrid.current).forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 48,
          scale: 0.98,
          duration: 0.85,
          delay: context.conditions?.desktop ? index * 0.12 : 0,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        })
      })
    }, cardGrid)
    return () => media.revert()
  }, [])

  useLayoutEffect(() => {
    if (!projectSection.current) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.home-project__copy, .home-project__image', projectSection.current).forEach((element) => {
        gsap.from(element, {
          y: 24, opacity: 0.65, duration: 0.8, ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })
    }, projectSection)
    return () => media.revert()
  }, [])

  return (
    <>
      <section ref={hero} className="home-hero" aria-labelledby="home-title">
        <OptimizedImage
          className="home-hero__photo"
          src="/photoAccueil.jpeg"
          alt="Équipe d’ingénieurs examinant les plans d’un projet sur un chantier"
          width="960"
          height="640"
          fetchPriority="high"
        />
        <div className="home-hero__overlay" />

        <div className="home-container home-hero__content">
          <p className="home-eyebrow home-eyebrow--light">
            <span className="sr-only">Génie civil et génie électrique</span>
            <span aria-hidden="true" className="home-hero__specialty">
              <span className="home-hero__specialty-animated">
                <span ref={specialtyText}>Génie civil</span>
                <span className="home-hero__cursor" />
              </span>
              <span className="home-hero__specialty-static">Génie civil & génie électrique</span>
            </span>
          </p>
          <h1 id="home-title">
            <HighlightWords text="L’ingénierie au service" /><br />{' '}
            <span className="home-hero__accent-mask"><span className="home-hero__accent"><HighlightWords text="de vos projets" /></span></span>
          </h1>
          <div className="home-hero__description text-pretty">
            <p><HighlightWords text="Notre BET est spécialisé dans l’ingénierie du bâtiment et des infrastructures. Nous intervenons dans les domaines du génie civil, des études structurelles et du génie électrique, en assurant la conception, le dimensionnement et l’optimisation des solutions techniques." /></p>
            <p><HighlightWords text="Nous mettons notre savoir-faire et notre rigueur au service de projets exigeant qualité, fiabilité, performance et maîtrise technique, partout au Maroc." /></p>
          </div>
          <div className="home-hero__actions">
            <Link className="home-hero__link home-hero__link--primary" to="/services">
              Découvrir nos services
              <ServiceIcon name="arrow-right" />
            </Link>
            <Link className="home-hero__link" to="/contact">
              Parler de votre projet
              <ServiceIcon name="arrow-right" />
            </Link>
          </div>
          <a className="home-hero__discover" href="#presentation">
            Découvrir notre bureau <ServiceIcon name="arrow-down" />
          </a>
        </div>

        <div className="home-accreditation">
          <div className="home-container home-accreditation__inner">
            <span className="home-accreditation__icon">
              <ServiceIcon name="shield" />
            </span>
            <div className="home-accreditation__text">
              <p className='text-6xl'>BET AGRÉÉ PAR L'ÉTAT : D14 D15</p>
            </div>
          </div>
        </div>
      </section>

      <section id="presentation" className="home-presentation" aria-labelledby="presentation-title">
        <div className="home-container">
          <div className="home-section-heading">
            <p className="home-eyebrow">H&A Ingénieure</p>
            <h2 id="presentation-title">Nos domaines d’intervention</h2>
          </div>

          <div ref={cardGrid} className="home-cards">
            {cards.map((card, index) => (
              <div className="home-card-reveal" key={card.title}>
                <article className="home-card">
                  <div className="home-card__top">
                    <span className="home-card__icon">
                      <ServiceIcon name={card.icon} />
                    </span>
                    <span className="home-card__number" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{card.title}</h3>
                  <p className="home-card__description">{card.description}</p>
                  <ul className="home-card__list">
                    {card.items.map((item) => (
                      <li key={item}>
                        <ServiceIcon name="check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featuredProject && (
        <section ref={projectSection} className="home-project" aria-labelledby="home-project-title">
          <div className="home-container home-project__layout">
            <div className="home-project__copy">
              <p className="home-eyebrow">Nos réalisations</p>
              <h2 id="home-project-title">{featuredProject.title}</h2>
              <p className="home-project__description">{featuredProject.description}</p>
              <dl className="home-project__facts">
                {featuredProject.keyFigure && <div><dt>Puissance</dt><dd>{featuredProject.keyFigure.value}</dd></div>}
                <div><dt>Projet</dt><dd>{featuredProject.building}</dd></div>
              </dl>
              <Link className="home-project__link" to={`/experiences#${featuredProject.id}`}>
                Découvrir cette étude <ServiceIcon name="arrow-right" />
              </Link>
            </div>
            <div className="home-project__image">
              <OptimizedImage
                src={featuredProject.images[0].src}
                alt={featuredProject.images[0].alt}
                width={featuredProject.images[0].width}
                height={featuredProject.images[0].height}
                sizes="(min-width: 1336px) 734px, (min-width: 1024px) 60vw, calc(100vw - 40px)"
                loading="lazy"
              />
              <p>Installation photovoltaïque · Étude structurelle</p>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default Home

