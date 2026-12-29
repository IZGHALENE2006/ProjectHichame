import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experienceProjects } from '../data/experienceProjects'
import ExperienceGallery from './ExperienceGallery'
import ServiceIcon from './ServiceIcon'
import OptimizedImage from './OptimizedImage'
import './Realizations.css'

gsap.registerPlugin(ScrollTrigger)

const containerClass = 'mx-auto w-full max-w-[1336px] px-5 sm:px-8 lg:px-12'
// Keep the listing image preload in generate-static-pages.mjs in sync.
const cardSizes = '(min-width: 1336px) 604px, (min-width: 1024px) calc(50vw - 64px), (min-width: 768px) calc(50vw - 48px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)'

function NousExp() {
  const { hash } = useLocation()
  const selectedProject = experienceProjects.find((project) => hash === `#${project.id}`)
  const page = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const previousProjectId = useRef(selectedProject?.id)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-experience-intro]', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', clearProps: 'opacity,transform' })
    }, page)
    return () => media.revert()
  }, [])

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-experience-reveal]', content.current).filter((element) => !element.closest('[hidden]')).forEach((element) => {
        gsap.from(element, {
          y: 28, opacity: 0, duration: 0.75, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })
    }, content)
    return () => media.revert()
  }, [selectedProject?.id])

  useEffect(() => {
    const previousId = previousProjectId.current
    if (previousId === selectedProject?.id) return
    previousProjectId.current = selectedProject?.id
    const targetId = selectedProject ? `${selectedProject.id}-title` : `${previousId}-card-link`
    document.getElementById(targetId)?.focus({ preventScroll: true })
  }, [selectedProject])

  return (
    <div ref={page} className="bg-[#f6f8fb]">
      <header className="relative isolate overflow-hidden bg-[#0b1828] py-12 text-white sm:py-16 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#1a527d,transparent_65%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 -z-10 size-[440px] rotate-12 rounded-[56px] border border-[#8dc8ff]/10 shadow-[0_0_0_48px_rgba(141,200,255,0.025),0_0_0_96px_rgba(141,200,255,0.025)]" />
        <div className={`${containerClass} grid items-end gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
          <div>
            <p data-experience-intro className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-[#a9d5ff] uppercase before:h-px before:w-7 before:bg-current">Études & références</p>
            <h1 data-experience-intro className="text-balance text-[42px] leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[68px]">Nos <span className="text-[#8dc8ff]">réalisations</span></h1>
          </div>
          <p data-experience-intro className="max-w-lg text-sm leading-7 text-[#c0d3e5] sm:text-base sm:leading-8">Découvrez nos études de faisabilité et de structure. Sélectionnez un projet pour consulter sa présentation, ses plans et ses vues de calcul.</p>
        </div>
      </header>

      <div ref={content} className={`${containerClass} py-10 sm:py-14 lg:py-16`}>
        <section id="realisations" aria-label="Nos projets" hidden={Boolean(selectedProject)} className="realization-grid scroll-mt-28">
          {experienceProjects.map((project, index) => (
            <article key={project.id} data-experience-reveal className="realization-card">
              <Link id={`${project.id}-card-link`} to={`/experiences#${project.id}`} className="realization-card__link" aria-labelledby={`${project.id}-card-title`}>
                <div className="realization-card__visual">
                  {!selectedProject && <OptimizedImage src={project.images[0].src} alt={project.images[0].alt} width={project.images[0].width} height={project.images[0].height} sizes={cardSizes} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} className="realization-card__image" />}
                </div>
                <div className="realization-card__body">
                  <p className="realization-card__category">{project.category}</p>
                  <h2 id={`${project.id}-card-title`}>{project.title}</h2>
                  <span className="realization-card__action" aria-hidden="true">Découvrir le projet <ServiceIcon name="arrow-right" /></span>
                </div>
              </Link>
            </article>
          ))}
        </section>

        {selectedProject && (
          <Link to="/experiences#realisations" className="realization-back"><ServiceIcon name="arrow-left" />Retour aux réalisations</Link>
        )}

        {experienceProjects.map((project, projectIndex) => (
          <article key={project.id} id={project.id} hidden={selectedProject?.id !== project.id} aria-labelledby={`${project.id}-title`} className="realization-detail scroll-mt-28">
            <div data-experience-reveal className="mb-7 flex flex-wrap items-center gap-3 sm:mb-9">
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#cfdeed] bg-white font-mono text-xs text-[#10518c]">{String(projectIndex + 1).padStart(2, '0')}</span>
              <p className="text-[10px] font-semibold tracking-[0.11em] text-[#10518c] uppercase sm:text-[11px]">{project.category}</p>
              <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-[#dce5ef]" />
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
              <div data-experience-reveal className="min-w-0 lg:sticky lg:top-32">
                <h2 id={`${project.id}-title`} tabIndex={-1} className="max-w-lg text-balance text-[32px] leading-[1.17] font-semibold tracking-[-0.04em] text-[#15191f] focus:outline-none sm:text-[40px] lg:text-[43px]">{project.title}</h2>
                <p className="mt-5 max-w-lg text-[15px] leading-[1.8] text-slate-600 sm:mt-6 sm:text-base">{project.description}</p>

                <dl className="mt-7 grid grid-cols-[0.85fr_1.15fr] gap-4 border-y border-[#dce5ef] py-6 sm:mt-8">
                  <div>
                    <dt className="mb-2 text-[10px] font-semibold tracking-[0.1em] text-slate-500 uppercase">{project.keyFigure.label}</dt>
                    <dd className="text-[28px] leading-tight font-semibold tracking-tight text-[#10518c] sm:text-[34px]">{project.keyFigure.value}</dd>
                  </div>
                  <div className="border-l border-[#dce5ef] pl-4 sm:pl-6">
                    <dt className="mb-2 text-[10px] font-semibold tracking-[0.1em] text-slate-500 uppercase">Type de projet</dt>
                    <dd className="text-sm leading-6 font-medium text-slate-800">{project.projectType}<br /><span className="font-normal text-slate-500">{project.building}</span></dd>
                  </div>
                  {project.location && (
                    <div className="col-span-2 border-t border-[#dce5ef] pt-4">
                      <dt className="mb-2 text-[10px] font-semibold tracking-[0.1em] text-slate-500 uppercase">Localisation</dt>
                      <dd className="text-sm leading-6 text-slate-600">{project.location}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 sm:mt-8">
                  <h3 className="text-sm font-semibold text-slate-800">{project.missions.length === 1 ? 'La mission' : 'Les étapes de la mission'}</h3>
                  <ul className="mt-4 space-y-3.5">
                    {project.missions.map((mission) => (
                      <li key={mission} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#e6eff9] text-[#10518c] [--icon-size:14px]"><ServiceIcon name="check" /></span>{mission}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/contact" className="mt-7 inline-flex min-h-12 items-center gap-4 rounded-lg bg-[#10518c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b3e6b] focus-visible:outline-offset-4 motion-reduce:transition-none sm:mt-9 [--icon-size:18px]">Parlons de votre projet <ServiceIcon name="arrow-right" /></Link>
              </div>

              <div data-experience-reveal className="min-w-0">
                {selectedProject?.id === project.id && <ExperienceGallery key={project.id} images={project.images} title={project.title} loading="eager" />}
                <p className="mt-4 text-center text-[13px] leading-6 text-slate-600">{project.images.length} vues du projet · Cliquez sur une image pour l’agrandir.</p>
              </div>
            </div>
          </article>
        ))}

        <div data-experience-reveal className="mt-12 flex flex-col gap-5 border-t border-[#dce5ef] pt-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-base font-semibold tracking-tight text-slate-800">Une expertise au service de vos idées.</p>
            <p className="mt-1 text-sm leading-7 text-slate-500">Découvrez nos domaines d’intervention en génie civil et électrique.</p>
          </div>
          <Link to="/services" className="inline-flex min-h-11 shrink-0 items-center gap-3 self-start rounded-md text-sm font-semibold text-[#10518c] underline-offset-4 hover:underline sm:self-auto [--icon-size:18px]">Découvrir nos services <ServiceIcon name="arrow-right" /></Link>
        </div>
      </div>
    </div>
  )
}

export default NousExp
