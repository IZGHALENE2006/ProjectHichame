import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { gsap } from 'gsap'
import type { ExperienceImage } from '../data/experienceProjects'
import ServiceIcon from './ServiceIcon'
import OptimizedImage from './OptimizedImage'
import { useAdjacentImagePreload } from '../hooks/useAdjacentImagePreload'

const displaySizes = '(min-width: 1336px) 694px, (min-width: 1024px) 55vw, calc(100vw - 40px)'

const controlClass = 'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#10518c] transition-colors hover:border-[#10518c] hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#10518c] motion-reduce:transition-none [--icon-size:20px]'

function ExperienceGallery({ images, title, loading = 'eager' }: { images: ExperienceImage[]; title: string; loading?: 'eager' | 'lazy' }) {
  const gallery = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const playback = useRef<HTMLButtonElement>(null)
  const direction = useRef(1)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const dialogTitleId = useId()
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [inView, setInView] = useState(false)
  const [visible, setVisible] = useState(!document.hidden)
  const [expanded, setExpanded] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const image = images[index]
  const autoPlaying = isPlaying && !hovered && inView && visible && !expanded && !reducedMotion

  const move = useCallback((step: number) => {
    direction.current = step
    setIndex((current) => (current + step + images.length) % images.length)
  }, [images.length])

  function navigate(step: number) {
    setIsPlaying(false)
    move(step)
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      event.stopPropagation()
      navigate(event.key === 'ArrowRight' ? 1 : -1)
    }
  }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(preference.matches)
    const updateVisibility = () => setVisible(!document.hidden)
    preference.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.2), { threshold: 0.2 })
    if (gallery.current) observer.observe(gallery.current)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!autoPlaying) return
    const timer = window.setTimeout(() => move(1), 6500)
    return () => window.clearTimeout(timer)
  }, [index, autoPlaying, move])

  useAdjacentImagePreload(images, index, displaySizes, inView && visible && !expanded, frame)

  useLayoutEffect(() => {
    if (reducedMotion) return
    const context = gsap.context(() => {
      gsap.fromTo(frame.current,
        { opacity: 0, x: direction.current * 20, scale: 1.025 },
        { opacity: 1, x: 0, scale: 1, duration: 0.75, ease: 'power3.out', clearProps: 'opacity,transform' },
      )
    }, gallery)
    return () => context.revert()
  }, [index, reducedMotion])

  useEffect(() => {
    if (!expanded || !dialog.current) return
    const element = dialog.current
    const trigger = opener.current
    const overflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
      trigger?.focus({ preventScroll: true })
    }
  }, [expanded])

  return (
    <div
      ref={gallery}
      role="region"
      aria-roledescription="carrousel"
      aria-label={`Images du projet : ${title}`}
      tabIndex={0}
      className="experience-gallery min-w-0 overflow-hidden rounded-2xl border border-[#dce5ef] bg-white shadow-[0_20px_70px_-24px_rgba(16,51,83,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10518c]"
      onKeyDown={handleKeys}
      onPointerEnter={(event) => { if (event.pointerType !== 'touch') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => { if (!playback.current?.contains(event.target)) setIsPlaying(false) }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
        <span className="text-[10px] font-semibold tracking-[0.14em] text-[#10518c] uppercase">L’étude en images</span>
        <span aria-hidden="true" className="font-mono text-xs text-slate-500"><span className="font-semibold text-[#10518c]">{String(index + 1).padStart(2, '0')}</span> / {String(images.length).padStart(2, '0')}</span>
      </div>

      <figure className="m-0">
        <button
          ref={opener}
          type="button"
          className="group relative block aspect-[16/10] w-full touch-pan-y cursor-zoom-in overflow-hidden bg-[#f7f9fc] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#10518c]"
          aria-label={`Agrandir l’image : ${image.title}`}
          aria-haspopup="dialog"
          onPointerDown={(event) => {
            swiped.current = false
            if (event.pointerType === 'touch') touch.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerUp={(event) => {
            if (!touch.current) return
            const dx = event.clientX - touch.current.x
            const dy = event.clientY - touch.current.y
            touch.current = null
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              swiped.current = true
              navigate(dx < 0 ? 1 : -1)
            }
          }}
          onPointerCancel={() => { touch.current = null }}
          onClick={() => {
            if (swiped.current) { swiped.current = false; return }
            setIsPlaying(false)
            setExpanded(true)
          }}
        >
          <div ref={frame} className="h-full w-full">
            <OptimizedImage src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={displaySizes} loading={loading} draggable={false} className="h-full w-full object-contain" />
          </div>
          <span className="absolute right-3 bottom-3 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-[#10518c] shadow-sm transition-colors group-hover:bg-[#10518c] group-hover:text-white motion-reduce:transition-none sm:right-4 sm:bottom-4">Agrandir l’image</span>
        </button>

        <figcaption aria-live={autoPlaying ? 'off' : 'polite'} aria-atomic="true" className="min-h-20 border-y border-slate-100 px-4 py-4 sm:px-6">
          <p className="text-sm leading-6 font-semibold text-slate-800"><span className="mr-2 font-mono text-[11px] font-normal text-[#10518c]">{String(index + 1).padStart(2, '0')}.</span>{image.title}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">Sélectionnez une vue pour découvrir l’étude.</p>
        </figcaption>
      </figure>

      <div className="grid grid-cols-3 gap-2 px-3 pt-3 min-[380px]:grid-cols-5 sm:px-5" aria-label="Choisir une vue du projet">
        {images.map((item, itemIndex) => (
          <button key={item.src} type="button" aria-label={`Afficher la vue ${itemIndex + 1} : ${item.title}`} aria-pressed={itemIndex === index} className={`group min-h-11 min-w-0 cursor-pointer rounded-lg p-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10518c] motion-reduce:transition-none ${itemIndex === index ? 'bg-[#edf4fb] ring-1 ring-[#10518c]' : 'hover:bg-slate-50'}`} onClick={() => {
            setIsPlaying(false)
            direction.current = itemIndex >= index ? 1 : -1
            setIndex(itemIndex)
          }}>
            <span className="block aspect-[4/3] overflow-hidden rounded-md border border-slate-100 bg-white"><OptimizedImage thumbnail src={item.src} alt="" width={item.width} height={item.height} loading="lazy" className="h-full w-full object-contain" /></span>
            <span className={`mt-1.5 block pb-1 text-center text-xs leading-4 ${itemIndex === index ? 'font-semibold text-[#10518c]' : 'text-slate-600'}`}>{item.shortTitle}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
        {!reducedMotion ? (
          <button ref={playback} type="button" aria-label={isPlaying ? 'Mettre le défilement en pause' : 'Lancer le défilement automatique'} aria-pressed={isPlaying} onClick={() => setIsPlaying((current) => !current)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-xs font-medium text-slate-600 hover:text-[#10518c] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#10518c] [--icon-size:18px]">
            <ServiceIcon name={isPlaying ? 'pause' : 'play'} />{isPlaying ? 'Pause' : 'Lecture auto'}
          </button>
        ) : <span className="text-xs text-slate-500">{index + 1} / {images.length}</span>}
        <div className="flex gap-2">
          <button type="button" className={controlClass} onClick={() => navigate(-1)} aria-label="Vue précédente"><ServiceIcon name="arrow-left" /></button>
          <button type="button" className={`${controlClass} !border-[#10518c] !bg-[#10518c] !text-white hover:!bg-[#0b3e6b]`} onClick={() => navigate(1)} aria-label="Vue suivante"><ServiceIcon name="arrow-right" /></button>
        </div>
      </div>

      <dialog ref={dialog} aria-labelledby={dialogTitleId} onCancel={(event) => { event.preventDefault(); setExpanded(false) }} onClose={() => setExpanded(false)} onClick={(event) => { if (event.target === event.currentTarget) setExpanded(false) }} onKeyDown={handleKeys} className="m-auto max-h-[calc(100svh_-_24px)] w-[calc(100%_-_24px)] max-w-[1320px] overflow-hidden rounded-2xl border border-white/15 bg-white p-0 shadow-2xl backdrop:bg-[#061322]/85 backdrop:backdrop-blur-sm">
        <div className="flex h-[88svh] max-h-[960px] flex-col">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-semibold tracking-[0.12em] text-[#10518c] uppercase">Vue {index + 1} sur {images.length}</p>
              <h2 id={dialogTitleId} className="text-sm leading-6 font-semibold text-slate-800 sm:text-base">{image.title}</h2>
            </div>
            <button type="button" onClick={() => setExpanded(false)} className={controlClass} aria-label="Fermer la vue agrandie"><ServiceIcon name="close" /></button>
          </div>
          <div className="min-h-0 flex-1 bg-[#f7f9fc] p-2 sm:p-5">
            {expanded && <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-full w-full object-contain" />}
          </div>
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 sm:px-6">
            <p className="max-w-48 text-xs leading-5 text-slate-500">Les flèches du clavier permettent aussi de changer de vue.</p>
            <div className="flex gap-2">
              <button type="button" className={controlClass} onClick={() => navigate(-1)} aria-label="Vue précédente en grand"><ServiceIcon name="arrow-left" /></button>
              <button type="button" className={controlClass} onClick={() => navigate(1)} aria-label="Vue suivante en grand"><ServiceIcon name="arrow-right" /></button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  )
}

export default ExperienceGallery
