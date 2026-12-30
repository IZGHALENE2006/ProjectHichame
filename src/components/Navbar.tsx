import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'
import OptimizedImage from './OptimizedImage'
import './Navbar.css'

const civilSections = [
  { id: 'structures', label: 'Structures' },
  { id: 'thermique', label: 'Thermique' },
  { id: 'acoustique', label: 'Acoustique' },
] as const

const electricalSections = [
  { id: 'courant-fort', label: 'Courant fort' },
  { id: 'courant-faible', label: 'Courant faible' },
] as const

function Navbar() {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [expandedService, setExpandedService] = useState<'civil' | 'electrique' | null>(null)
  const civilOpen = expandedService === 'civil'
  const electricalOpen = expandedService === 'electrique'
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const servicesButton = useRef<HTMLButtonElement>(null)
  const servicesMenu = useRef<HTMLUListElement>(null)
  const civilButton = useRef<HTMLButtonElement>(null)
  const civilMenu = useRef<HTMLUListElement>(null)
  const electricalButton = useRef<HTMLButtonElement>(null)
  const electricalMenu = useRef<HTMLUListElement>(null)
  const isCivilPage = pathname.replace(/\/+$/, '') === '/services/civil'
  const isElectricalPage = pathname.replace(/\/+$/, '') === '/services/electrique'
  const activeCivilSection = civilSections.find((section) => hash === `#${section.id}`)?.id ?? 'structures'

  function closeNavigation() {
    setMenuOpen(false)
    setServicesOpen(false)
    setExpandedService(null)
  }

  function closeServices() {
    setServicesOpen(false)
    setExpandedService(null)
  }

  function openServicesWithKeyboard(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    setServicesOpen(true)
    window.requestAnimationFrame(() => {
      if (!servicesMenu.current?.closest('[hidden]')) servicesMenu.current?.querySelector('a')?.focus()
    })
  }

  function openDomainWithKeyboard(event: ReactKeyboardEvent<HTMLDivElement>, service: 'civil' | 'electrique') {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    event.stopPropagation()
    setExpandedService(service)
    window.requestAnimationFrame(() => {
      const domainMenu = service === 'civil' ? civilMenu.current : electricalMenu.current
      if (!domainMenu?.closest('[hidden]')) domainMenu?.querySelector('a')?.focus()
    })
  }

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setMenuOpen(false)
        setServicesOpen(false)
        setExpandedService(null)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        if (expandedService) {
          setExpandedService(null)
          const domainButton = expandedService === 'civil' ? civilButton.current : electricalButton.current
          domainButton?.focus()
        } else if (servicesOpen) {
          setServicesOpen(false)
          setExpandedService(null)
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
      setExpandedService(null)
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
  }, [menuOpen, servicesOpen, expandedService])

  return (
    <header ref={header} className="site-header">
      <nav className="navbar" aria-label="Navigation principale">
        <Link className="navbar__brand" to="/" aria-label="H&A Ingénieure — Accueil" onClick={closeNavigation}>
          <OptimizedImage
            className="navbar__logo"
            src="/logo.jpeg"
            alt=""
            width="1080"
            height="823"
            sizes="78px"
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
          onClick={() => { setMenuOpen((open) => !open); closeServices() }}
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
              if (event.pointerType === 'mouse' && !event.currentTarget.contains(document.activeElement)) closeServices()
            }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeServices() }}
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
                onClick={() => { setServicesOpen((open) => !open); setExpandedService(null) }}
              >
                <span className="navbar__chevron" aria-hidden="true" />
              </button>
            </div>
            <div className="navbar__submenu-panel" hidden={!servicesOpen}>
              <ul ref={servicesMenu} id="navbar-services-menu" className="navbar__submenu" aria-label="Nos services">
                <li>
                  <div className="navbar__domain-row" onKeyDown={(event) => openDomainWithKeyboard(event, 'civil')}>
                    <NavLink className="navbar__submenu-link" to="/services/civil" onClick={closeNavigation}>
                      Génie civil
                    </NavLink>
                    <button
                      ref={civilButton}
                      type="button"
                      className="navbar__submenu-toggle"
                      aria-label={civilOpen ? 'Masquer les domaines du génie civil' : 'Afficher les domaines du génie civil'}
                      aria-expanded={civilOpen}
                      aria-controls="navbar-civil-menu"
                      onClick={() => setExpandedService((service) => service === 'civil' ? null : 'civil')}
                    >
                      <span className="navbar__chevron" aria-hidden="true" />
                    </button>
                  </div>
                  <ul ref={civilMenu} id="navbar-civil-menu" className="navbar__domain-sections" aria-label="Domaines du génie civil" hidden={!civilOpen}>
                    {civilSections.map((section) => (
                      <li key={section.id}>
                        <Link
                          className="navbar__submenu-link navbar__section-link"
                          to={`/services/civil#${section.id}`}
                          aria-current={isCivilPage && activeCivilSection === section.id ? 'location' : undefined}
                          onClick={closeNavigation}
                        >
                          {section.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li>
                  <div className="navbar__domain-row" onKeyDown={(event) => openDomainWithKeyboard(event, 'electrique')}>
                    <NavLink className="navbar__submenu-link" to="/services/electrique" onClick={closeNavigation}>
                      Génie électrique
                    </NavLink>
                    <button
                      ref={electricalButton}
                      type="button"
                      className="navbar__submenu-toggle"
                      aria-label={electricalOpen ? 'Masquer les domaines du génie électrique' : 'Afficher les domaines du génie électrique'}
                      aria-expanded={electricalOpen}
                      aria-controls="navbar-electrical-menu"
                      onClick={() => setExpandedService((service) => service === 'electrique' ? null : 'electrique')}
                    >
                      <span className="navbar__chevron" aria-hidden="true" />
                    </button>
                  </div>
                  <ul ref={electricalMenu} id="navbar-electrical-menu" className="navbar__domain-sections" aria-label="Domaines du génie électrique" hidden={!electricalOpen}>
                    {electricalSections.map((section) => (
                      <li key={section.id}>
                        <Link
                          className="navbar__submenu-link navbar__section-link"
                          to={`/services/electrique#${section.id}`}
                          aria-current={isElectricalPage && hash === `#${section.id}` ? 'location' : undefined}
                          onClick={closeNavigation}
                        >
                          {section.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          </li>
          <li>
            <NavLink className="navbar__link" to="/experiences" onClick={closeNavigation}>
              Nos réalisations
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
