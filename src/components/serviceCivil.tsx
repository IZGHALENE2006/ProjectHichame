import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { civilServices } from '../data/civilServices'
import type { CivilService } from '../data/civilServices'
import StructureCarousel from './StructureCarousel'
import ServiceIcon from './ServiceIcon'
import OptimizedImage from './OptimizedImage'
import './Services.css'
import './Civil.css'

gsap.registerPlugin(ScrollTrigger)

const containerClass = 'mx-auto w-full max-w-[1336px] px-5 sm:px-8 lg:px-12'
const eyebrowClass = 'mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#10518c] before:h-px before:w-7 before:bg-current'
const symbolClass = 'inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-[#edf4fc] text-[#10518c]'
const interventionIcons = ['drafting', 'building', 'layers', 'shield', 'building', 'document', 'document', 'users'] as const

function ServiceSection({ service, active }: { service: CivilService; active: boolean }) {
  return (
    <section
      id={service.id}
      hidden={!active}
      aria-labelledby={`${service.id}-title`}
      className={`civil-service-section border-b border-slate-200/70 py-12 sm:py-16 lg:py-20 ${service.id === 'thermique' ? 'bg-[#f5f7fb]' : 'bg-white'}`}
    >
      <div className={containerClass}>
        <header data-civil-reveal className="mb-8 max-w-4xl sm:mb-11">
          <p className={eyebrowClass}>{service.number} / {service.subtitle}</p>
          <h2 id={`${service.id}-title`} tabIndex={-1} className="max-w-3xl text-[28px] leading-[1.2] font-semibold tracking-[-0.035em] text-[#15191f] focus:outline-none sm:text-4xl">
            {service.title}
          </h2>
          <div className="mt-5 space-y-3 text-[15px] leading-[1.8] text-slate-600 sm:text-base">
            {(service.id === 'structures' ? service.introduction.slice(0, 1) : service.introduction).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>

        {service.id === 'structures' && (
          <div className="mb-10 grid items-center gap-8 sm:mb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
            <div data-civil-reveal className="min-w-0">
              {active && <StructureCarousel />}
            </div>
            <div data-civil-reveal className="min-w-0 space-y-5 text-[15px] leading-[1.8] text-slate-600 sm:text-base">
              {service.introduction.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        )}

        {service.interventions && (
          <div data-civil-reveal className="civil-interventions">
            <div className="civil-interventions__heading">
              <h3 id={`${service.id}-interventions-title`}>Nos domaines d’intervention</h3>
              <p>Conception, dimensionnement et suivi d’exécution.</p>
            </div>
            <ul aria-labelledby={`${service.id}-interventions-title`} className="civil-interventions__list">
              {service.interventions.map((intervention, index) => (
                <li key={intervention}>
                  <span className="civil-interventions__icon"><ServiceIcon name={interventionIcons[index] ?? 'check'} /></span>
                  <span>{intervention}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={`grid items-start gap-8 lg:gap-14 ${service.image ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' : ''}`}>
          {service.image && (
            <div data-civil-reveal className="min-w-0 lg:sticky lg:top-[216px] [@media(max-height:800px)]:!static">
              <figure className="m-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_32px_rgba(16,40,70,0.04)]">
                <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                  <span className="size-1.5 rounded-full bg-[#10518c]" />
                  {service.subtitle}
                </div>
                <div className={`flex items-center justify-center overflow-hidden bg-[#edf0f4] ${service.id === 'thermique' ? 'h-[380px] sm:h-[460px]' : 'aspect-[3/2]'}`}>
                  <OptimizedImage src={service.image.src} alt={service.image.alt} sizes="(min-width: 1024px) 50vw, calc(100vw - 40px)" loading="lazy" className="h-full w-full object-contain" />
                </div>
                <figcaption className="flex items-center gap-4 border-t border-slate-100 p-5">
                  <span className={symbolClass}><ServiceIcon name={service.icon} /></span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800">{service.navTitle === 'Thermique' ? 'Performance énergétique' : 'Confort acoustique'}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{service.image.caption}</p>
                  </div>
                </figcaption>
              </figure>
            </div>
          )}

          <div data-civil-reveal className="min-w-0">
            <div className="mb-2 flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#edf4fc] text-[#10518c] [--icon-size:20px]"><ServiceIcon name={service.icon} /></span>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">Nos prestations</h3>
            </div>
            <ul className="m-0 list-none divide-y divide-slate-200/80 p-0" aria-label={`Prestations : ${service.navTitle}`}>
              {service.prestations.map((item) => (
                <li key={item.title} className="flex gap-3 py-4">
                  <span className="mt-1 shrink-0 text-[#10518c] [--icon-size:16px]"><ServiceIcon name="check" /></span>
                  <div>
                    <h4 className="text-base leading-relaxed font-semibold text-slate-800">{item.title}</h4>
                    <p className="mt-1 text-[15px] leading-[1.75] text-slate-600">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <aside data-civil-reveal aria-label={`${service.commitment.title} : ${service.navTitle}`} className="mt-10 grid gap-5 rounded-xl border border-[#dce7f3] bg-[#eef4fb] p-6 sm:mt-12 sm:p-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,2fr)] lg:gap-10">
          <div>
            <span className="mb-3 inline-flex text-[#10518c]"><ServiceIcon name="shield" /></span>
            <h3 className="text-lg font-semibold tracking-tight text-slate-900">{service.commitment.title}</h3>
          </div>
          <div className="space-y-3 text-[15px] leading-[1.8] text-slate-600">
            {service.commitment.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {service.commitment.ambition && (
              <p className="border-t border-[#d3dfed] pt-4 text-[#163e64]">
                <strong className="font-semibold">Notre ambition : </strong>{service.commitment.ambition}
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  )
}

function ServiceCivil() {
  const { hash } = useLocation()
  const activeService = civilServices.find((service) => hash === `#${service.id}`) ?? civilServices[0]
  const activeIndex = civilServices.indexOf(activeService)
  const previousService = civilServices[activeIndex - 1]
  const nextService = civilServices[activeIndex + 1]
  const page = useRef<HTMLDivElement>(null)
  const previousId = useRef(activeService.id)

  useLayoutEffect(() => {
    if (!page.current) return
    const scope = page.current
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-civil-intro]', { y: 18, opacity: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out', clearProps: 'opacity,transform' })
    }, scope)
    return () => media.revert()
  }, [])

  useLayoutEffect(() => {
    const scope = page.current?.querySelector<HTMLElement>(`#${activeService.id}`)
    if (!scope) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-civil-reveal]', scope).forEach((element) => {
        gsap.from(element, {
          y: 22, opacity: 0, duration: 0.6, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })
    }, scope)
    return () => media.revert()
  }, [activeService.id])

  useEffect(() => {
    if (previousId.current === activeService.id) return
    previousId.current = activeService.id
    document.getElementById(`${activeService.id}-title`)?.focus({ preventScroll: true })
  }, [activeService.id])

  return (
    <div ref={page} className="civil-page bg-white">
      <header className="overflow-hidden bg-[#0b1828] bg-[radial-gradient(ellipse_at_top_right,#153f64,transparent_65%)] pt-6 pb-12 text-white sm:pb-16">
        <div className={containerClass}>
    
          <div className="pt-9 sm:pt-12">
            <p data-civil-intro className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.17em] text-[#9acbfa] uppercase before:h-px before:w-7 before:bg-current">Structures et isolation du bâtiment</p>
            <h1 data-civil-intro className="text-[42px] leading-[1.1] font-semibold tracking-[-0.045em] sm:text-6xl">Études de <span className="text-[#8dc8ff]">génie civil</span></h1>
            <p data-civil-intro className="mt-6 max-w-2xl text-[15px] leading-[1.9] text-[#b9c9db] sm:text-base">
              Pour construire, agrandir ou rénover un bâtiment au Maroc, notre bureau d’études
              en génie civil étudie sa structure et son isolation thermique et acoustique.
            </p>
          </div>
        </div>
      </header>

      <nav className="electrical-navigation civil-navigation" aria-label="Domaines du génie civil">
        <div className="services-container electrical-navigation__links civil-navigation__links">
          {civilServices.map((service) => (
            <Link key={service.id} to={`/services/civil#${service.id}`} aria-current={activeService.id === service.id ? 'location' : undefined}>
              <ServiceIcon name={service.icon} />{service.navTitle}
            </Link>
          ))}
        </div>
      </nav>

      {civilServices.map((service) => <ServiceSection key={service.id} service={service} active={activeService.id === service.id} />)}

      <nav className="civil-pager" aria-label="Poursuivre la découverte du génie civil">
        <div className={`${containerClass} civil-pager__links`}>
          <Link className="civil-pager__link" to={previousService ? `/services/civil#${previousService.id}` : '/services'}>
            <ServiceIcon name="arrow-left" />
            <span><span className="civil-pager__label">{previousService ? 'Domaine précédent' : 'Toutes nos expertises'}</span><strong>{previousService?.navTitle ?? 'Nos services'}</strong></span>
          </Link>
          <Link className="civil-pager__link civil-pager__link--next" to={nextService ? `/services/civil#${nextService.id}` : '/contact'}>
            <span><span className="civil-pager__label">{nextService ? 'Domaine suivant' : 'Parlons de votre projet'}</span><strong>{nextService?.navTitle ?? 'Nous contacter'}</strong></span>
            <ServiceIcon name="arrow-right" />
          </Link>
        </div>
      </nav>

      <footer className="bg-[#0b1828] py-10 text-white sm:py-12">
        <div className={`${containerClass} flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between`}>
          <div>
            <p className="text-xl font-semibold tracking-tight">Une ingénierie complémentaire.</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#b9c9db]">Découvrez également nos études en courant fort et courant faible.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/services" className="inline-flex min-h-11 items-center gap-2 text-xs text-[#b9c9db] hover:text-white [--icon-size:16px]"><ServiceIcon name="arrow-left" /> Nos services</Link>
            <Link to="/services/electrique" className="inline-flex min-h-12 items-center gap-4 rounded-md border border-[#456584] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#183956] [--icon-size:16px]">Génie électrique <ServiceIcon name="arrow-right" /></Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ServiceCivil

