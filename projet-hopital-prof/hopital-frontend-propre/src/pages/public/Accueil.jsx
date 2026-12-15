import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, Users, HeartHandshake, Newspaper, Phone } from 'lucide-react';
import { CONFIG, SERVICES, DEPARTEMENTS, MEDECINS, ACTUALITES } from '../../data/contenu';
import { IconeService } from '../../components/Icones';
import { Card } from '../../components/ui';

const AVANTAGES = [
  { icone: <Users size={24} />, titre: 'Équipe dédiée', texte: 'Des professionnels de santé qualifiés et passionnés.' },
  { icone: <Clock size={24} />, titre: 'Disponibilité', texte: 'Des horaires adaptés, urgences 24h/24 et 7j/7.' },
  { icone: <HeartHandshake size={24} />, titre: 'Approche humaine', texte: 'Un accueil respectueux, bienveillant et confidentiel.' },
  { icone: <ShieldCheck size={24} />, titre: 'Sécurité', texte: 'Des protocoles rigoureux pour votre santé et votre sérénité.' },
];

export default function Accueil() {
  const navigate = useNavigate();
  const actualitesRecentes = ACTUALITES.slice(0, 3);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container">
          <div className="hero-badge">
            <ShieldCheck size={15} /> Établissement hospitalier certifié
          </div>
          <h1>{CONFIG.nom}</h1>
          <p>{CONFIG.slogan}. Des soins accessibles, une équipe à votre écoute et des services complets pour toute la famille.</p>
          <div className="hero-actions">
            <button className="btn btn-blanc" onClick={() => navigate('/rendez-vous')}>
              Prendre rendez-vous <ArrowRight size={17} />
            </button>
            <button className="btn" style={{ background: 'rgba(255,255,255,.16)', border: '1.5px solid rgba(255,255,255,.4)', boxShadow: 'none' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,.25)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,.16)'; }}
              onClick={() => navigate('/services')}>
              Découvrir nos services
            </button>
          </div>
          <div className="hero-stats">
            <div><strong>10+</strong><span>Services médicaux</span></div>
            <div><strong>6</strong><span>Départements</span></div>
            <div><strong>24h/24</strong><span>Service d'urgences</span></div>
            <div><strong>100%</strong><span>Engagement patient</span></div>
          </div>
        </div>
      </section>

      {/* ===== Bandeau urgences ===== */}
      <div className="bandeau-urgence">
        <div className="container">
          <strong><ShieldCheck size={19} style={{ color: '#ff8fa3' }} /> Une urgence ? N'attendez pas.</strong>
          <span>Service d'urgences ouvert jour et nuit — appelez le <span className="num">{CONFIG.urgences}</span></span>
        </div>
      </div>

      {/* ===== Présentation ===== */}
      <section className="section">
        <div className="container grid-2-colonnes" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Bienvenue</span>
            <h2 style={{ fontSize: '2.1rem', marginBottom: 18 }}>Votre santé, notre priorité absolue</h2>
            <p style={{ color: 'var(--gris)', marginBottom: 14 }}>
              {CONFIG.nom} est un établissement hospitalier engagé dans la prise en charge
              globale de la santé. Nous combinons expertise médicale, technologies modernes
              et une approche humaine centrée sur le patient.
            </p>
            <p style={{ color: 'var(--gris)', marginBottom: 28 }}>
              De la consultation de routine aux urgences vitales, notre équipe vous accompagne
              à chaque étape de votre parcours de soins.
            </p>
            <Link to="/apropos" className="btn btn-secondaire">En savoir plus sur nous</Link>
          </div>
          <div className="grille grille-2">
            {AVANTAGES.map((f, i) => (
              <Card key={i}>
                <div className="icone-chips">{f.icone}</div>
                <h3 style={{ fontSize: '1.02rem' }}>{f.titre}</h3>
                <p>{f.texte}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Nos soins</span>
            <h2>Services médicaux</h2>
            <p>Une gamme complète de soins pour répondre aux besoins de votre santé et de votre famille.</p>
          </div>
          <div className="grille grille-3">
            {SERVICES.slice(0, 6).map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} style={{ color: 'inherit' }}>
                <Card>
                  <div className="icone-chips"><IconeService nom={s.icone} size={24} /></div>
                  <h3>{s.nom}</h3>
                  <p>{s.description}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: '.85rem', fontWeight: 600 }}>
                    En savoir plus <ArrowRight size={14} />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/services" className="btn">Voir tous les services</Link>
          </div>
        </div>
      </section>

      {/* ===== Départements ===== */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Organisation</span>
            <h2>Nos départements</h2>
            <p>Des pôles spécialisés pour une prise en charge coordonnée et de qualité.</p>
          </div>
          <div className="grille grille-3">
            {DEPARTEMENTS.slice(0, 3).map((d, i) => (
              <Card key={i}>
                <div className="icone-chips"><Users size={24} /></div>
                <h3>{d.nom}</h3>
                <p>{d.description}</p>
                <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {d.services.map((s) => (
                    <span key={s} className="badge badge-gris">{s}</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/departements" className="btn btn-secondaire">Tous les départements</Link>
          </div>
        </div>
      </section>

      {/* ===== Médecins ===== */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">L'équipe</span>
            <h2>Nos médecins</h2>
            <p>Une équipe de spécialistes dévoués à votre santé.</p>
          </div>
          <div className="grille grille-3">
            {MEDECINS.slice(0, 3).map((m, i) => (
              <Card key={i}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
                  <div className="icone-cercle" style={{ background: 'linear-gradient(135deg, var(--rouge), var(--rouge-fonce))', width: 52, height: 52, fontSize: '1rem' }}>
                    {m.nom.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: 2 }}>{m.nom}</h3>
                    <span style={{ color: 'var(--rouge)', fontWeight: 600, fontSize: '.82rem' }}>{m.specialite}</span>
                  </div>
                </div>
                <p>{m.bio}</p>
              </Card>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/medecins" className="btn btn-secondaire">Rencontrer toute l'équipe</Link>
          </div>
        </div>
      </section>

      {/* ===== Actualités ===== */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow"><Newspaper size={14} /> Actualités</span>
            <h2>Les dernières nouvelles</h2>
            <p>Restez informé de la vie de {CONFIG.nom} et de nos initiatives santé.</p>
          </div>
          <div className="grille grille-3">
            {actualitesRecentes.map((a) => (
              <Link key={a.id} to={`/actualites/${a.id}`} style={{ color: 'inherit' }}>
                <Card>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <BadgeCategorie cat={a.categorie} />
                    <span style={{ fontSize: '.78rem', color: 'var(--gris-clair)' }}>
                      {new Date(a.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem' }}>{a.titre}</h3>
                  <p>{a.resume}</p>
                </Card>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/actualites" className="btn btn-secondaire">Toutes les actualités</Link>
          </div>
        </div>
      </section>

      {/* ===== CTA final ===== */}
      <section className="section" style={{ background: 'linear-gradient(120deg, var(--rouge-fonce), var(--rouge))', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', fontSize: '2.1rem', marginBottom: 14 }}>Besoin d'un rendez-vous ?</h2>
          <p style={{ opacity: .9, maxWidth: 560, margin: '0 auto 30px' }}>
            Notre secrétariat est à votre disposition pour organiser votre consultation.
            Appelez-nous au {CONFIG.telephone} ou utilisez notre formulaire en ligne.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-blanc" onClick={() => navigate('/rendez-vous')}>
              Prendre rendez-vous <ArrowRight size={17} />
            </button>
            <a href={`tel:${CONFIG.telephone}`} className="btn" style={{ background: 'rgba(255,255,255,.16)', border: '1.5px solid rgba(255,255,255,.4)', boxShadow: 'none' }}>
              <Phone size={16} /> {CONFIG.telephone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function BadgeCategorie({ cat }) {
  const types = { Établissement: 'rouge', Santé: 'vert', 'Vie de l\'établissement': 'bleu', Événement: 'orange' };
  return <span className={`badge badge-${types[cat] || 'gris'}`}>{cat}</span>;
}
