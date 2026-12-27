import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import NotFound from './components/NotFound'

// A usable 404 body before JavaScript loads, using the same visual components.
export function renderNotFound(): string {
  return renderToStaticMarkup(
    <StaticRouter location="/404">
      <Navbar />
      <main id="accueil"><NotFound /></main>
      <Footer />
    </StaticRouter>,
  )
}
