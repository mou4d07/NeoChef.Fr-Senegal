import type { Metadata } from 'next'
import Link from 'next/link'
import EmailContactCard from '@/components/EmailContactCard'

export const metadata: Metadata = {
  title: 'Prendre rendez-vous',
  description:
    'Réservez un échange avec Néo Chef.fe Sénégal. Échangeons sur vos besoins, identifions vos priorités et imaginons un accompagnement adapté.',
}

export default function RendezVousPage() {
  return (
    <main id="top">

      {/* HERO + CALENDLY */}
      <section className="rdv-hero section--tight">
        <div className="wrap rdv-grid">
          <div className="rdv-intro">
            <p className="eyebrow reveal">Prendre contact</p>
            <h1 className="h-lg reveal">Réservez votre créneau d&apos;échange</h1>
            <p className="lead reveal" style={{ marginTop: '1.1rem' }}>
              Construisons ensemble une hospitalité plus forte, plus humaine et mieux transmise.
              Choisissez le moment qui vous convient — l&apos;échange est sans engagement.
            </p>
            <ol className="rdv-steps reveal">
              <li>
                <span className="n">1</span>
                <div>
                  <b>Échangeons sur vos besoins</b>
                  <p>Comprendre votre contexte, vos équipes et vos enjeux.</p>
                </div>
              </li>
              <li>
                <span className="n">2</span>
                <div>
                  <b>Identifions vos priorités</b>
                  <p>Ce qui compte le plus, ici et maintenant.</p>
                </div>
              </li>
              <li>
                <span className="n">3</span>
                <div>
                  <b>Imaginons un accompagnement adapté</b>
                  <p>Un dispositif sur mesure, ancré dans vos réalités.</p>
                </div>
              </li>
            </ol>
          </div>

          <div className="reveal" id="calendly">
            <div className="calendly-card">
              <div className="ch">
                <span className="dotrow">
                  <i style={{ background: '#E76F51' }}></i>
                  <i style={{ background: '#E9C46A' }}></i>
                  <i style={{ background: '#2A9D8F' }}></i>
                </span>
                <span className="t">Calendly — Néo Chef.fe Sénégal</span>
              </div>
              <div className="calendly-placeholder">
                <div className="ph-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="17" rx="2"/>
                    <path d="M3 9h18M8 2v4M16 2v4" strokeLinecap="round"/>
                    <path d="m9 15 2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Widget Calendly à connecter</h3>
                <p className="hint">
                  Le calendrier de réservation s&apos;affichera ici. Remplacez l&apos;adresse
                  ci-dessous par votre lien Calendly dans{' '}
                  <b>app/rendez-vous/page.tsx</b>&nbsp;:
                </p>
                <code>https://calendly.com/[LIEN-CALENDLY-A-REMPLACER]</code>
                <p className="hint">
                  En attendant, vous pouvez nous joindre par email, téléphone ou WhatsApp ci-dessous.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COORDONNÉES */}
      <section className="section--tight" style={{ paddingBottom: 'clamp(56px,8vw,96px)' }}>
        <div className="wrap">
          <p className="eyebrow reveal">Coordonnées</p>
          <h2 className="h-md reveal">Une autre façon de nous joindre</h2>
          <div className="contact-cards">
            <EmailContactCard />
            <a className="ccard reveal" href="tel:+33668760945">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 4h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="lab">Téléphone</span>
              <span className="val">+33 6 68 76 09 45</span>
            </a>
            <a className="ccard reveal" href="https://wa.me/33668760945" target="_blank" rel="noopener">
              <span className="ic">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.6-.6-2.9-1.3-4.8-4.2-4.9-4.4-.1-.2-1.2-1.5-1.2-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.5.1.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.6-.8c.2-.2.3-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/>
                </svg>
              </span>
              <span className="lab">WhatsApp</span>
              <span className="val">Écrire un message</span>
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
