import { Link } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="relative overflow-hidden bg-[#f5f7fa]">
      <div className="mx-auto grid min-h-[65svh] w-full max-w-[1336px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 lg:py-24">
        <div className="min-w-0 max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#10518c] uppercase before:h-px before:w-7 before:bg-current">Erreur 404</p>
          <h1 id="not-found-title" className="text-4xl leading-[1.12] font-semibold tracking-[-0.045em] text-[#15191f] sm:text-5xl lg:text-6xl">Page introuvable</h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">La page que vous recherchez n’existe pas ou a été déplacée. Retrouvez nos prestations depuis l’accueil ou consultez nos services.</p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Link to="/" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#10518c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b3e6b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10518c] motion-reduce:transition-none [--icon-size:18px]"><ServiceIcon name="arrow-left" /> Retour à l’accueil</Link>
            <Link to="/services" className="inline-flex min-h-12 items-center text-sm font-semibold text-[#10518c] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10518c]">Découvrir nos services</Link>
          </div>
        </div>
        <div aria-hidden="true" className="relative flex aspect-[4/3] min-w-0 items-center justify-center overflow-hidden border border-[#214665] bg-[#0b1828]">
          <svg className="absolute inset-0 h-full w-full text-[#8dc8ff]/15" viewBox="0 0 480 360" fill="none" preserveAspectRatio="xMidYMid slice"><path d="M0 60h480M0 120h480M0 180h480M0 240h480M0 300h480M60 0v360M120 0v360M180 0v360M240 0v360M300 0v360M360 0v360M420 0v360" stroke="currentColor" /><path d="M60 300 240 60l180 240H60Z" stroke="currentColor" strokeWidth="1.5" /></svg>
          <span className="relative text-[clamp(6rem,17vw,12rem)] leading-none font-semibold tracking-tighter text-[#8dc8ff]">404</span>
          <span className="absolute bottom-0 left-0 h-1 w-20 bg-[#8dc8ff]" />
        </div>
      </div>
    </section>
  )
}
