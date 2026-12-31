import { Link, useLocation } from 'react-router-dom'
import { Mail, Linkedin, Github, MapPin, MessageCircle } from 'lucide-react'

export default function Footer() {
  const location = useLocation()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && location.pathname === '/') {
      e.preventDefault()
      const id = href.replace('/#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <div className="footer__top">
          <div>
            <p className="footer__brand-name">Abraham Bassayi</p>
            <p className="footer__brand-title">AI Automation & Business Systems Developer</p>
            <p className="footer__brand-desc">
              Building practical automation systems and software that help businesses work smarter.
            </p>
          </div>

          <div>
            <p className="footer__heading">Navigation</p>
            <div className="footer__links">
              <Link to="/" className="footer__link">Home</Link>
              <Link to="/#projects" className="footer__link" onClick={(e) => handleNavClick(e, '/#projects')}>Projects</Link>
              <Link to="/#services" className="footer__link" onClick={(e) => handleNavClick(e, '/#services')}>Services</Link>
              <Link to="/#about" className="footer__link" onClick={(e) => handleNavClick(e, '/#about')}>About</Link>
              <Link to="/#contact" className="footer__link" onClick={(e) => handleNavClick(e, '/#contact')}>Contact</Link>
            </div>
          </div>

          <div>
            <p className="footer__heading">Connect</p>
            <div className="footer__links">
              <a href="mailto:bassayiabraham@gmail.com" className="footer__link">bassayiabraham@gmail.com</a>
              <a href="https://www.linkedin.com/in/bassayi-abraham-56b548387" target="_blank" rel="noopener noreferrer" className="footer__link">LinkedIn</a>
              <a href="https://github.com/bassayiabraham499-cpu" target="_blank" rel="noopener noreferrer" className="footer__link">GitHub</a>
              <a href="https://upwork.com/freelancers/~01c5bd92e3d4fb3c2b?mp_source=share&viewMode=1" target="_blank" rel="noopener noreferrer" className="footer__link">Upwork</a>
              <a href="https://x.com/ab_automate?s=11" target="_blank" rel="noopener noreferrer" className="footer__link">X (@ab_automate)</a>
              <a href="https://www.instagram.com/bassayi_automations?evlk=MW9ncHI1dXk5OHFsdQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="footer__link">Instagram</a>
              <a href="https://wa.me/233509716156?text=Hello%2C%20I%20found%20your%20website%20and%20I%27d%20like%20to%20connect." target="_blank" rel="noopener noreferrer" className="footer__link">WhatsApp</a>
            </div>
            <div className="footer__social-links">
              <a href="mailto:bassayiabraham@gmail.com" className="footer__social-link" aria-label="Email">
                <Mail size={18} />
              </a>
              <a href="https://www.linkedin.com/in/bassayi-abraham-56b548387" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://github.com/bassayiabraham499-cpu" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://wa.me/233509716156?text=Hello%2C%20I%20found%20your%20website%20and%20I%27d%20like%20to%20connect." target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="WhatsApp">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Abraham Bassayi. All rights reserved.</p>
          <p className="footer__location">
            <MapPin size={14} />
            Cape Coast, Ghana
          </p>
        </div>
      </div>
    </footer>
  )
}
