'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  const isRdv = pathname === '/rendez-vous'
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="fcol fcol--brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="flogo" src="/assets/logo-light.png" alt="Néo Chef.fe Sénégal" />
          <p className="footer-tagline">Former. Accompagner. Valoriser. Transmettre.</p>
        </div>
        <div className="fcol">
          <h4>Contact</h4>
          <div className="footer-list">
            <a href="mailto:neochef.fe@gmail.com">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="m3 7 9 6 9-6"/>
              </svg>
              neochef.fe@gmail.com
            </a>
            <a href="tel:+33668760945">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 4h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round"/>
              </svg>
              +33 6 68 76 09 45
            </a>
            <a href="https://wa.me/33668760945" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.6-.6-2.9-1.3-4.8-4.2-4.9-4.4-.1-.2-1.2-1.5-1.2-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.5.1.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.6-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
        <div className="fcol">
          <h4>Néo Chef.fe Sénégal</h4>
          <div className="footer-list">
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.35-7-10a7 7 0 0 1 14 0c0 5.65-7 10-7 10z"/>
                <circle cx="12" cy="11" r="2.5"/>
              </svg>
              Sénégal — [Adresse à compléter]
            </span>
            <span style={{ color: 'rgba(244,240,232,.5)', fontSize: '.92rem' }}>
              Réseaux sociaux&nbsp;: [À COMPLÉTER]
            </span>
          </div>
          {isRdv ? (
            <Link className="btn btn--gold" href="/" style={{ marginTop: '1.2rem' }}>
              Retour à l&apos;accueil
            </Link>
          ) : (
            <Link className="btn btn--gold" href="/rendez-vous" style={{ marginTop: '1.2rem' }}>
              Prendre rendez-vous
            </Link>
          )}
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {year} Néo Chef.fe Sénégal — Institut de la transmission culinaire.</span>
        <span className="verbs">Former · Accompagner · Valoriser · Transmettre</span>
      </div>
    </footer>
  )
}
