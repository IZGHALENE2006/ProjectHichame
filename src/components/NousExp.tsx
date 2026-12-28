import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experienceProjects } from '../data/experienceProjects'
import ExperienceGallery from './ExperienceGallery'
import ServiceIcon from './ServiceIcon'

gsap.registerPlugin(ScrollTrigger)

const containerClass = 'mx-auto w-full max-w-[1336px] px-5 sm:px-8 lg:px-12'

function NousExp() {
  const page = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-experience-intro]', { y: 22, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', clearProps: 'opacity,transform' })
      gsap.utils.toArray<HTMLElement>('[data-experience-reveal]', page.current).forEach((element) => {
        gsap.from(element, {
          y: 28, opacity: 0, duration: 0.75, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })
    }, page)
    return () => media.revert()
  }, [])

  return (
    <div ref={page} className="bg-[#f6f8fb]">
      <header className="relative isolate overflow-hidden bg-[#0b1828] py-12 text-white sm:py-16 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#1a527d,transparent_65%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 -z-10 size-[440px] rotate-12 rounded-[56px] border border-[#8dc8ff]/10 shadow-[0_0_0_48px_rgba(141,200,255,0.025),0_0_0_96px_rgba(141,200,255,0.025)]" />
        <div className={`${containerClass} grid items-end gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
          <div>
            <p data-experience-intro className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-[#a9d5ff] uppercase before:h-px before:w-7 before:bg-current">Études & références</p>
            <h1 data-experience-intro className="text-balance text-[42px] leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-[68px]">Nos études de structure <span className="text-[#8dc8ff]">en pratique</span></h1>
          </div>
          <p data-experience-intro className="max-w-lg text-sm leading-7 text-[#c0d3e5] sm:text-base sm:leading-8">D’une toiture photovoltaïque à un projet de hangar, découvrez nos études de faisabilité et de structure à travers les plans, les modèles et les vues de chaque projet.</p>
        </div>
      </header>

      <div className={`${containerClass} py-10 sm:py-14 lg:py-16`}>
        {experienceProjects.map((project, projectIndex) => (
          <article key={project.id} id={project.id} aria-labelledby={`${project.id}-title`} className="scroll-mt-28 not-first:mt-20">
            <div data-experience-reveal className="mb-7 flex flex-wrap items-center gap-3 sm:mb-9">
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#cfdeed] bg-white font-mono text-xs text-[#10518c]">{String(projectIndex + 1).padStart(2, '0')}</span>
              <p className="text-[10px] font-semibold tracking-[0.11em] text-[#10518c] uppercase sm:text-[11px]">{project.category}</p>
              <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-[#dce5ef]" />
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
              <div data-experience-reveal className="min-w-0 lg:sticky lg:top-32">
                <h2 id={`${project.id}-title`} className="max-w-lg text-balance text-[32px] leading-[1.17] font-semibold tracking-[-0.04em] text-[#15191f] sm:text-[40px] lg:text-[43px]">{project.title}</h2>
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
                <ExperienceGallery images={project.images} title={project.title} loading={projectIndex === 0 ? 'eager' : 'lazy'} />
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
