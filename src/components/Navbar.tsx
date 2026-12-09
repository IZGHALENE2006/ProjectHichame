import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const servicesButton = useRef<HTMLButtonElement>(null)
  const servicesMenu = useRef<HTMLUListElement>(null)

  function closeNavigation() {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  function openServicesWithKeyboard(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    setServicesOpen(true)
    window.requestAnimationFrame(() => servicesMenu.current?.querySelector('a')?.focus())
  }

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setMenuOpen(false)
        setServicesOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false)
          servicesButton.current?.focus()
        } else {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => {
      setServicesOpen(false)
      if (desktop.matches) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen, servicesOpen])

  return (
    <header ref={header} className="site-header">
      <nav className="navbar" aria-label="Navigation principale">
        <Link className="navbar__brand" to="/" aria-label="H&A Ingénieure — Accueil" onClick={closeNavigation}>
          <img
            className="navbar__logo"
            src="/logo.jpeg"
            alt=""
            width="1080"
            height="823"
            fetchPriority="high"
          />
          <span className="navbar__identity">
            <span className="navbar__name"><span>H&A</span> Ingénieure</span>
            <span className="navbar__tagline">Bureau d’études techniques agréé</span>
          </span>
        </Link>

        <button
          ref={menuButton}
          type="button"
          className="navbar__menu-toggle"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-links"
          onClick={() => { setMenuOpen((open) => !open); setServicesOpen(false) }}
        >
          <ServiceIcon name={menuOpen ? 'close' : 'menu'} />
        </button>

        <ul id="navbar-links" className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          <li>
            <NavLink className="navbar__link" to="/" end onClick={closeNavigation}>
              Accueil
            </NavLink>
          </li>
          <li
            className="navbar__services"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches) setServicesOpen(true)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) setServicesOpen(false)
            }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false) }}
          >
            <div className="navbar__services-row" onKeyDown={openServicesWithKeyboard}>
              <NavLink className="navbar__link" to="/services" onClick={closeNavigation}>
                Nos services
              </NavLink>
              <button
                ref={servicesButton}
                type="button"
                className="navbar__submenu-toggle"
                aria-label={servicesOpen ? 'Masquer les services' : 'Afficher les services'}
                aria-expanded={servicesOpen}
                aria-controls="navbar-services-menu"
                onClick={() => setServicesOpen((open) => !open)}
              >
                <span className="navbar__chevron" aria-hidden="true" />
              </button>
            </div>
            <div className="navbar__submenu-panel" hidden={!servicesOpen}>
              <ul ref={servicesMenu} id="navbar-services-menu" className="navbar__submenu" aria-label="Nos services">
                <li>
                  <NavLink className="navbar__submenu-link" to="/services/civil" onClick={closeNavigation}>
                    <span className="navbar__submenu-icon"><ServiceIcon name="building" /></span>
                    Génie civil
                  </NavLink>
                </li>
                <li>
                  <NavLink className="navbar__submenu-link" to="/services/electrique" onClick={closeNavigation}>
                    <span className="navbar__submenu-icon"><ServiceIcon name="bolt" /></span>
                    Génie électrique
                  </NavLink>
                </li>
                <li>
                  <span className="navbar__submenu-link navbar__submenu-link--disabled" aria-disabled="true">
                    <span className="navbar__submenu-icon"><ServiceIcon name="layers" /></span>
                    Test1 <span className="navbar__soon">Bientôt</span>
                  </span>
                </li>
              </ul>
            </div>
          </li>
          <li>
            <NavLink className="navbar__link" to="/experiences" onClick={closeNavigation}>
              Nos expériences
            </NavLink>
          </li>
          <li>
            <NavLink className="navbar__link" to="/recrutement" onClick={closeNavigation}>
              Recrutement
            </NavLink>
          </li>
          <li>
            <NavLink className="navbar__link" to="/contact" onClick={closeNavigation}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
