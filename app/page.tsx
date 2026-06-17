import Link from 'next/link'

export default function HomePage() {
  return (
    <main id="top">

      {/* HERO */}
      <section className="hero wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-verbs reveal">
              <span>Former</span>
              <span>Accompagner</span>
              <span>Valoriser</span>
              <span>Transmettre</span>
            </div>
            <h1 className="h-xl reveal">
              Le partenaire de celles et ceux qui font grandir l&apos;hospitalité
            </h1>
            <p className="lead reveal">
              Institut de la transmission culinaire. Nous accompagnons l&apos;hôtellerie-restauration,
              le tourisme et la formation dans la structuration et l&apos;évolution des pratiques de
              transmission et de montée en compétences au Sénégal.
            </p>
            <div className="hero-cta reveal">
              <Link className="btn btn--primary" href="/rendez-vous">
                Prendre rendez-vous <span className="arr" aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn--ghost" href="#services">Découvrir nos services</Link>
            </div>
          </div>
          <div className="hero-figure reveal">
            <div className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/team.jpg" alt="L'équipe de Néo Chef.fe Sénégal en veste de cuisine" />
            </div>
            <div className="hero-badge">
              <div className="k">4</div>
              <div className="l">axes d&apos;intervention : former, accompagner, valoriser, transmettre.</div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTE */}
      <section className="section band-forest manifesto">
        <div className="wrap">
          <div className="ctx">
            <p className="eyebrow reveal">Pourquoi Néo Chef.fe Sénégal&nbsp;?</p>
            <p className="quote reveal">
              L&apos;avenir de l&apos;hospitalité passe aussi par la{' '}
              <span className="em">qualité de la formation.</span>
            </p>
            <p className="lead muted reveal" style={{ marginTop: '1.6rem', maxWidth: '60ch' }}>
              Le Sénégal connaît aujourd&apos;hui un développement important des métiers du tourisme,
              de l&apos;hôtellerie et de la restauration. Le secteur évolue vite&nbsp;: les attentes
              montent, les équipes ont besoin de repères, et la transmission devient un vrai enjeu de qualité.
            </p>
          </div>
          <div className="stat-row reveal">
            <div className="stat">
              <div className="q">«&nbsp;Comment former les futures générations&nbsp;?&nbsp;»</div>
              <p>Accompagner la montée en compétences et rendre les métiers plus attractifs.</p>
            </div>
            <div className="stat">
              <div className="q">«&nbsp;Comment répondre aux standards&nbsp;?&nbsp;»</div>
              <p>Structurer durablement le secteur et professionnaliser les pratiques.</p>
            </div>
            <div className="stat">
              <div className="q">«&nbsp;Transmettre&nbsp;: un plus&nbsp;?&nbsp;»</div>
              <p>Pour nous, transmettre n&apos;est pas un plus&nbsp;: c&apos;est une responsabilité.</p>
            </div>
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section className="section" id="apropos">
        <div className="wrap about-grid">
          <div className="about-photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/team.jpg" alt="Transmission et savoir-faire — Néo Chef.fe Sénégal" />
          </div>
          <div className="about-copy">
            <p className="eyebrow reveal">Ce que nous défendons</p>
            <h2 className="h-lg reveal">
              Une vision humaine, exigeante et durable des métiers de la cuisine
            </h2>
            <p className="lead reveal" style={{ marginTop: '1.2rem' }}>
              Néo Chef.fe Sénégal accompagne les acteurs de l&apos;hôtellerie-restauration, du tourisme
              et de la formation dans la réflexion, la structuration et l&apos;évolution des pratiques
              de transmission et de montée en compétences.
            </p>
            <p className="reveal muted">
              Notre approche repose sur l&apos;expertise terrain, l&apos;accompagnement humain, la
              transmission des savoir-faire, la professionnalisation des pratiques et une vision
              contemporaine des métiers de la cuisine.
            </p>

            <div className="values reveal">
              <div className="value">
                <span className="dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <b>Ancrage local</b>
              </div>
              <div className="value">
                <span className="dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 7 9 18l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <b>Professionnalisation des pratiques</b>
              </div>
              <div className="value">
                <span className="dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 8h10M7 12h6M5 20l3-3h11a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <b>Transmission des savoir-faire</b>
              </div>
              <div className="value">
                <span className="dot">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m14.5-6.5-1.4 1.4M7.9 16.1l-1.4 1.4m12 0-1.4-1.4M7.9 7.9 6.5 6.5" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="3.5"/>
                  </svg>
                </span>
                <b>Vision moderne du métier</b>
              </div>
            </div>

            <div className="reveal" style={{ marginTop: '2rem', padding: '1.4rem 1.5rem', background: 'var(--paper)', border: '1px solid var(--line)', borderRadius: 'var(--radius)' }}>
              <p className="note-todo">À compléter</p>
              <p style={{ margin: '.9rem 0 0', fontFamily: 'var(--ff-display)', fontWeight: 600, color: 'var(--forest)', fontSize: '1.15rem' }}>
                Rosalyne — fondatrice de Néo Chef.fe Sénégal
              </p>
              <p className="muted" style={{ marginTop: '.4rem' }}>
                [À COMPLÉTER&nbsp;: parcours, expertise et engagement de Rosalyne. Cette information
                n&apos;était pas présente dans le brief ni dans la plaquette — merci de fournir quelques
                lignes de présentation.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section--tight" id="services" style={{ background: 'var(--cream-2)' }}>
        <div className="wrap">
          <div className="services-head">
            <div>
              <p className="eyebrow reveal">Comment nous agissons</p>
              <h2 className="h-lg reveal">Nos services &amp; formations</h2>
            </div>
            <p className="lead reveal">
              Quatre axes d&apos;intervention pensés au plus près des réalités du terrain — pour former
              les équipes, accompagner les établissements, valoriser les talents et former celles et ceux
              qui transmettent.
            </p>
          </div>

          <div className="cards">
            <article className="card reveal">
              <div className="card-top"><span className="idx">01</span><span className="tag">Sur site</span></div>
              <p className="card-kicker">Former</p>
              <h3>Formation &amp; montée des compétences</h3>
              <ul>
                <li>Formation en situation de travail, sur site et durant les temps de travail</li>
                <li>Structuration des brigades</li>
                <li>Transmission des standards et méthodes de travail</li>
                <li>Développement des compétences culinaires et opérationnelles</li>
                <li>Renforcement de l&apos;autonomie et de la stabilité des équipes</li>
              </ul>
            </article>

            <article className="card reveal">
              <div className="card-top"><span className="idx">02</span><span className="tag">Accompagner</span></div>
              <p className="card-kicker">Accompagner</p>
              <h3>Consulting &amp; accompagnement des établissements</h3>
              <ul>
                <li>Conseil stratégique</li>
                <li>Structuration des équipes</li>
                <li>Création et optimisation des cartes</li>
                <li>Développement de concepts culinaires</li>
                <li>Accompagnement opérationnel</li>
              </ul>
            </article>

            <article className="card reveal">
              <div className="card-top"><span className="idx">03</span><span className="tag">Valoriser</span></div>
              <p className="card-kicker">Valoriser</p>
              <h3>Valorisation de la gastronomie et des talents</h3>
              <ul>
                <li>Événements culinaires</li>
                <li>Concours &amp; masterclass</li>
                <li>Promotion des chefs et jeunes talents</li>
                <li>Valorisation du patrimoine gastronomique sénégalais</li>
              </ul>
            </article>

            <article className="card reveal">
              <div className="card-top"><span className="idx">04</span><span className="tag">11&nbsp;heures</span></div>
              <p className="card-kicker">Transmettre</p>
              <h3>Formation de formateurs en cuisine</h3>
              <ul>
                <li>Formation de 11&nbsp;heures, en présentiel ou en e-learning</li>
                <li>Méthodologie pédagogique</li>
                <li>Techniques de transmission et d&apos;animation culinaire</li>
                <li>Professionnalisation des formateurs</li>
              </ul>
            </article>
          </div>

          <div className="reveal" style={{ marginTop: 'clamp(30px,4vw,48px)' }}>
            <Link className="btn btn--primary" href="/rendez-vous">
              Discutons de vos besoins <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section className="section band-forest" id="offres">
        <div className="wrap">
          <p className="eyebrow reveal">À qui nous parlons — quand intervenir</p>
          <h2 className="h-lg reveal" style={{ maxWidth: '18ch' }}>
            Nos offres s&apos;adaptent à votre réalité et à vos priorités
          </h2>
          <p className="lead muted reveal" style={{ marginTop: '1.1rem', maxWidth: '58ch' }}>
            Chaque accompagnement est construit sur mesure. Nous échangeons sur vos besoins,
            identifions vos priorités et imaginons un dispositif adapté.
          </p>

          <div className="offers" style={{ marginTop: 'clamp(34px,5vw,56px)' }}>
            <article className="offer reveal">
              <div className="num">01</div>
              <h3>Hôtels, restaurants &amp; établissements touristiques</h3>
              <p>
                Vous souhaitez faire monter vos équipes en compétences, renforcer la qualité de service
                et structurer durablement la transmission des savoir-faire.
              </p>
              <p className="when">
                Quand renforcer la qualité de service, développer les compétences et structurer la
                transmission interne.
              </p>
            </article>

            <article className="offer reveal">
              <div className="num">02</div>
              <h3>Écoles de cuisine &amp; centres de formation</h3>
              <p>
                Vous formez déjà des jeunes ou des équipes et souhaitez mieux accompagner, encadrer et
                professionnaliser les parcours d&apos;apprentissage.
              </p>
              <p className="when">
                Quand moderniser ses pratiques pédagogiques et professionnaliser ses parcours de formation.
              </p>
            </article>

            <article className="offer reveal">
              <div className="num">03</div>
              <h3>Acteurs du tourisme &amp; de l&apos;hospitalité</h3>
              <p>
                Vous voulez valoriser les métiers de l&apos;hospitalité, les rendre plus attractifs et
                accompagner durablement l&apos;évolution du secteur.
              </p>
              <p className="when">
                Quand réfléchir collectivement à l&apos;avenir des métiers et valoriser l&apos;hospitalité
                sénégalaise.
              </p>
            </article>
          </div>

          <div className="formats reveal">
            <span className="chip"><span className="d"></span>Formation en situation de travail</span>
            <span className="chip"><span className="d"></span>Présentiel</span>
            <span className="chip"><span className="d"></span>E-learning</span>
            <span className="chip"><span className="d"></span>Accompagnement opérationnel</span>
            <span className="chip"><span className="d"></span>Événements &amp; masterclass</span>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="section cta-band">
        <div className="cta-deco" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 2c-1 3-3 4-3 7a3 3 0 0 0 6 0c0-3-2-4-3-7zM8 13c-1 0-2 1-2 3a3 3 0 0 0 6 0M16 13c1 0 2 1 2 3a3 3 0 0 1-6 0M4 22h16"/>
          </svg>
        </div>
        <div className="wrap cta-inner">
          <div>
            <h2 className="h-lg">
              Construisons ensemble une hospitalité plus forte, plus humaine et mieux transmise.
            </h2>
            <p className="lead">
              Échangeons sur vos besoins, identifions vos priorités et imaginons un accompagnement adapté.
            </p>
          </div>
          <Link className="btn btn--gold" href="/rendez-vous">
            Prendre rendez-vous <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

    </main>
  )
}
