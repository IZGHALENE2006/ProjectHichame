import { Link } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import OptimizedImage from './OptimizedImage'
import './Services.css'
import './ElectricalViews.css'

const courantFort = [
  'Études de conception et dimensionnement des installations électriques.',
  'Élaboration des plans et schémas électriques.',
  'Réalisation des notes de calcul électriques.',
  'Dimensionnement des équipements et des réseaux de distribution électrique.',
  'Élaboration des plans d’éclairage et de prises de courant.',
  'Études des installations d’alimentation électrique et de distribution BT.',
  'Rédaction des Cahiers des Prescriptions Spéciales (CPS).',
  'Élaboration des dossiers techniques et des plans d’exécution.',
]

const courantFaible = [
  'Réseaux informatiques et câblage structuré',
  'Réseaux téléphoniques et prises de communication',
  'Systèmes de détection et d’alarme incendie',
  'Systèmes de vidéosurveillance CCTV',
  'Contrôle d’accès et gestion des accès',
  'Interphonie et vidéophonie',
  'Systèmes d’alarme intrusion',
  'Sonorisation et systèmes de diffusion sonore',
  'Réseaux de communication et infrastructures CFA',
  'Pré-équipement pour les systèmes de gestion technique du bâtiment GTB/GTC',
  'Études et coordination des différents réseaux courants faibles',
]

const projectSteps = [
  'Analyse du besoin',
  'Conception',
  'Dimensionnement',
  'Plans & schémas',
  'Dossier technique',
  'Coordination',
  'Assistance au suivi des travaux',
]

function StudyList({ items }: { items: string[] }) {
  return (
    <ul className="electrical-study__list">
      {items.map((item) => (
        <li key={item}><ServiceIcon name="check" /><span>{item}</span></li>
      ))}
    </ul>
  )
}

function ServiceElectrique() {
  const { hash, state } = useLocation()
  const activeService = hash === '#courant-faible' || (hash !== '#courant-fort' && state?.electricalService === 'courant-faible')
    ? 'courant-faible'
    : 'courant-fort'
  const previousService = useRef(activeService)

  useEffect(() => {
    if (previousService.current === activeService) return
    previousService.current = activeService
    if (hash === '#courant-fort' || hash === '#courant-faible') {
      document.getElementById(activeService === 'courant-fort' ? 'cfo-title' : 'cfa-title')?.focus({ preventScroll: true })
    }
  }, [activeService, hash])

  return (
    <div className="electrical-page">
      <header className="electrical-hero">
        <div className="services-container">
          <div className="electrical-hero__inner">
            <div className="electrical-hero__copy">
              <p className="services-eyebrow services-eyebrow--light">Génie électrique</p>
              <h1>Études électriques <span>du bâtiment</span></h1>
              <p className="electrical-hero__description">
                Notre bureau d’études électriques dimensionne l’alimentation et l’éclairage
                des bâtiments au Maroc, ainsi que leurs réseaux de communication et de sécurité.
              </p>
            </div>
          </div>
        </div>
      </header>

      <nav className="electrical-navigation" aria-label="Sections du service électrique">
        <div className="services-container electrical-navigation__links">
          <div className="electrical-view-options" role="group" aria-label="Domaines du génie électrique">
            <Link to="/services/electrique#courant-fort" aria-current={activeService === 'courant-fort' ? 'location' : undefined}>Courant fort <span>CFO</span></Link>
            <Link to="/services/electrique#courant-faible" aria-current={activeService === 'courant-faible' ? 'location' : undefined}>Courant faible <span>CFA</span></Link>
          </div>
          <div className="electrical-view-details">
            <Link to="/services/electrique#approche" state={{ electricalService: activeService }}>Notre approche</Link>
            <Link to="/services/electrique#demarche" state={{ electricalService: activeService }}>Notre démarche</Link>
            <Link to="/services/electrique#engagement" state={{ electricalService: activeService }}>Notre engagement</Link>
          </div>
        </div>
      </nav>

      <div className="services-container electrical-studies">
        <section id="courant-fort" className="electrical-study" aria-labelledby="cfo-title" hidden={activeService !== 'courant-fort'}>
          <figure className="electrical-study__visual">
            <OptimizedImage src="/CourantFort.webp" alt="Étude de courant fort : tableau électrique, schéma unifilaire, distribution et calcul d’éclairage" width="1536" height="1024" sizes="(min-width: 1336px) 605px, (min-width: 1024px) 50vw, calc(100vw - 40px)" loading={activeService === 'courant-fort' ? 'eager' : 'lazy'} />
            <figcaption>
              <div><strong>Puissance & distribution</strong><span>Des installations pensées dans leur ensemble.</span></div>
              <span className="electrical-study__code">CFO</span>
            </figcaption>
          </figure>
          <div className="electrical-study__content">
            <p className="services-eyebrow">01 / Puissance et distribution</p>
            <h2 id="cfo-title" tabIndex={-1}>Études en génie électrique – Courants forts <span>(CFO)</span></h2>
            <p className="electrical-study__description">
              Nous assurons la conception et le dimensionnement des installations électriques
              en courants forts (CFO), en proposant des solutions techniques adaptées aux exigences
              de chaque projet. Notre approche repose sur la maîtrise des aspects techniques,
              la sécurité des installations et l’optimisation des performances énergétiques.
            </p>
            <h3 className="mb-4 text-base font-semibold">Nos prestations comprennent :</h3>
            <StudyList items={courantFort} />
            <p className="electrical-study__description pt-6">
              Nous intervenons sur des projets résidentiels, tertiaires et industriels dans toutes
              les villes du Royaume du Maroc, avec pour objectif de garantir des installations
              fiables, sécurisées, performantes et conformes aux normes et réglementations
              techniques en vigueur.
            </p>
          </div>
        </section>

        <section id="courant-faible" className="electrical-study electrical-study--reverse" aria-labelledby="cfa-title" hidden={activeService !== 'courant-faible'}>
          <figure className="electrical-study__visual">
            <OptimizedImage src="/Courant%20Faible%20.webp" alt="Étude de courant faible : réseaux informatiques, communication, vidéosurveillance, contrôle d’accès et sécurité incendie" width="1536" height="1024" sizes="(min-width: 1336px) 605px, (min-width: 1024px) 50vw, calc(100vw - 40px)" loading={activeService === 'courant-faible' ? 'eager' : 'lazy'} />
            <figcaption>
              <span className="service-symbol"><ServiceIcon name="network" /></span>
              <div><strong>Communication & sécurité</strong><span>Des réseaux connectés aux besoins du bâtiment.</span></div>
              <span className="electrical-study__code">CFA</span>
            </figcaption>
          </figure>
          <div className="electrical-study__content">
            <p className="services-eyebrow">02 / Communication et sécurité</p>
            <h2 id="cfa-title" tabIndex={-1}>Courant faible <span>(CFA)</span></h2>
            <p className="electrical-study__description">
              Nous concevons les réseaux de communication et les systèmes de sécurité
              et de gestion technique selon les besoins du bâtiment.
            </p>
            <StudyList items={courantFaible} />
          </div>
        </section>
      </div>

      <nav className="electrical-view-pager" aria-label="Découvrir l’autre domaine électrique">
        <div className="services-container electrical-view-pager__inner">
          <Link to={`/services/electrique#${activeService === 'courant-fort' ? 'courant-faible' : 'courant-fort'}`}>
            <span>
              <small>Découvrez également</small>
              <strong>{activeService === 'courant-fort' ? 'Courant faible (CFA)' : 'Courant fort (CFO)'}</strong>
            </span>
            <ServiceIcon name="arrow-right" />
          </Link>
        </div>
      </nav>

      <section id="approche" className="electrical-approach" aria-labelledby="approach-title">
        <div className="services-container electrical-approach__inner">
          <div>
            <span className="service-symbol"><ServiceIcon name="layers" /></span>
            <p className="services-eyebrow">Notre approche</p>
            <h2 id="approach-title">Coordination avec les autres corps d’état</h2>
          </div>
          <div className="electrical-prose">
            <p>
              Notre démarche repose sur une conception globale permettant
              d’assurer la cohérence technique entre les installations
              électriques CFO, CFA et les autres corps d’état.
            </p>
            <p>
              Nous réalisons les études en tenant compte de l’architecture du
              bâtiment, des besoins fonctionnels, des contraintes techniques,
              de la sécurité des personnes et des équipements, ainsi que
              des objectifs de performance énergétique.
            </p>
            <p>
              Chaque projet fait l’objet d’une étude adaptée à sa nature et
              à son niveau de complexité, avec une attention particulière
              portée au dimensionnement, à la sécurité, à la fiabilité,
              à la maintenabilité et à l’optimisation des coûts.
            </p>
          </div>
        </div>
      </section>

      <section id="demarche" className="electrical-process services-container" aria-labelledby="process-title">
        <p className="services-eyebrow">Notre démarche</p>
        <h2 id="process-title">Les étapes de l’étude électrique</h2>
        <p className="electrical-process__intro">Notre bureau d’études accompagne le projet à différentes étapes :</p>
        <ol className="electrical-process__steps">
          {projectSteps.map((step, index) => (
            <li key={step}>
              <span className="electrical-process__number" aria-hidden="true">0{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="electrical-process__note">
          Notre objectif est de fournir des études électriques claires,
          précises et directement exploitables par les entreprises, tout
          en assurant une coordination efficace avec l’ensemble des
          intervenants du projet.
        </p>
      </section>

      <section id="engagement" className="electrical-commitment" aria-labelledby="commitment-title">
        <div className="services-container electrical-commitment__inner">
          <div>
            <span className="service-symbol"><ServiceIcon name="shield" /></span>
            <p className="services-eyebrow services-eyebrow--light">Qualité · Rigueur · Fiabilité</p>
            <h2 id="commitment-title">Notre engagement.</h2>
          </div>
          <div className="electrical-prose">
            <p>
              Nous plaçons la qualité des études, la rigueur technique et
              la fiabilité des solutions au cœur de notre démarche afin
              de contribuer à la réussite de chaque projet.
            </p>
            <p>
              Qu’il s’agisse d’un bâtiment résidentiel, tertiaire,
              commercial, industriel ou d’un projet d’infrastructure,
              nous proposons des solutions électriques adaptées aux
              besoins spécifiques de nos clients.
            </p>
            <div className="electrical-commitment__actions">
              <Link className="electrical-contact-link" to="/contact">Parlons de votre projet <ServiceIcon name="arrow-right" /></Link>
              <Link className="services-back-link" to="/services">
                <ServiceIcon name="arrow-left" /> Retour à nos services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceElectrique

