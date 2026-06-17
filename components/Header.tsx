'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <nav className="nav" aria-label="Navigation principale">
          <Link className="brand" href="/" aria-label="Néo Chef.fe Sénégal — accueil">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-mark" src="/assets/mark.png" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-mark brand-mark-light" src="/assets/mark-light.png" alt="" />
            <span className="brand-tt">
              <span className="brand-name">Néo<i>|</i>Chef.fe</span>
              <span className="brand-sub">Institut de la transmission culinaire</span>
            </span>
          </Link>
          <div className="nav-links">
            <Link href="/">Accueil</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#offres">Offres</Link>
            <Link href="/rendez-vous">Prendre rendez-vous</Link>
          </div>
          <div className="nav-actions">
            <Link className="btn btn--gold" href="/rendez-vous">Prendre rendez-vous</Link>
            <button
              className="nav-toggle"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={toggleMenu}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </header>
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobileMenu">
        <Link href="/" onClick={closeMenu}>Accueil</Link>
        <Link href="/#services" onClick={closeMenu}>Services</Link>
        <Link href="/#offres" onClick={closeMenu}>Offres</Link>
        <Link href="/rendez-vous" onClick={closeMenu}>Prendre rendez-vous</Link>
        <Link className="btn btn--gold" href="/rendez-vous" onClick={closeMenu}>Prendre rendez-vous</Link>
      </div>
    </>
  )
}
