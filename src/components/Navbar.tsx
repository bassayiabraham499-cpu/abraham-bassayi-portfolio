import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // If we're on the homepage and clicking a hash link
    if (href.startsWith('/#') && location.pathname === '/') {
      e.preventDefault()
      const id = href.replace('/#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
      setMobileOpen(false)
    }
    // If we're on another page and clicking a hash link, navigate to / first
    // react-router will handle the navigation, then we scroll
    if (href.startsWith('/#') && location.pathname !== '/') {
      setMobileOpen(false)
    }
  }

  return (
    <>
      <nav className="nav" role="navigation" aria-label="Main navigation">
        <div className="nav__container">
          <Link to="/" className="nav__brand" aria-label="Abraham Bassayi — Home">
            <span className="nav__brand-icon" aria-hidden="true">AB</span>
            Abraham Bassayi
          </Link>

          <div className="nav__links">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`nav__link${location.pathname === link.href ? ' nav__link--active' : ''}`}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              className="btn btn--primary nav__cta nav__cta-desktop"
              onClick={(e) => handleNavClick(e, '/#contact')}
            >
              Discuss a Project <ArrowRight size={16} />
            </Link>
          </div>

          <div className="nav__mobile-actions">
            <Link
              to="/#contact"
              className="btn btn--primary nav__cta-mobile"
              onClick={(e) => handleNavClick(e, '/#contact')}
            >
              Book a Call
            </Link>
            <button
              className="nav__mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`nav__mobile-menu${mobileOpen ? ' is-open' : ''}`}
        role="menu"
      >
        {navLinks.map(link => (
          <Link
            key={link.label}
            to={link.href}
            className="nav__mobile-link"
            role="menuitem"
            onClick={(e) => handleNavClick(e, link.href)}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/#contact"
          className="btn btn--primary nav__mobile-cta"
          onClick={(e) => handleNavClick(e, '/#contact')}
        >
          Discuss a Project <ArrowRight size={16} />
        </Link>
      </div>
    </>
  )
}
