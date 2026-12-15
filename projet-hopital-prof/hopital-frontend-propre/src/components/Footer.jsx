import { Link } from 'react-router-dom';
import { Cross, Phone, Mail, MapPin, Clock, Siren } from 'lucide-react';
import { CONFIG, SERVICES } from '../data/contenu';

const ANNEE = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: 18 }}>
              <div className="logo-embleme"><Cross size={22} /></div>
              <div className="logo-texte">
                <h1>{CONFIG.nom}</h1>
                <span>{CONFIG.slogan}</span>
              </div>
            </div>
            <p style={{ fontSize: '.9rem', maxWidth: 300 }}>
              Établissement hospitalier dédié aux soins de qualité,
              à l'écoute et au respect de chaque patient.
            </p>
          </div>
          <div>
            <h4>Navigation</h4>
            <Link to="/apropos">À propos</Link><br />
            <Link to="/services">Services médicaux</Link><br />
            <Link to="/departements">Départements</Link><br />
            <Link to="/medecins">Nos médecins</Link><br />
            <Link to="/actualites">Actualités</Link><br />
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Services</h4>
            {SERVICES.slice(0, 5).map((s) => (
              <div key={s.id}><Link to={`/services/${s.id}`}>{s.nom}</Link></div>
            ))}
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p><Phone size={15} /> {CONFIG.telephone}</p>
            <p><Mail size={15} /> {CONFIG.email}</p>
            <p><MapPin size={15} /> {CONFIG.adresse}</p>
            <p><Clock size={15} /> {CONFIG.horaires}</p>
            <p style={{ color: '#ff8fa3', fontWeight: 600 }}>
              <Siren size={15} /> Urgences : {CONFIG.urgences}
            </p>
          </div>
        </div>
        <div className="footer-bas">
          <span>© {ANNEE} {CONFIG.nom} — Tous droits réservés.</span>
        </div>
      </div>
    </footer>
  );
}
