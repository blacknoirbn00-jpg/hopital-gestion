import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Cross, Menu, X, LogIn, Phone, Clock, Siren } from 'lucide-react';
import { CONFIG } from '../data/contenu';

const LIENS = [
  { to: '/', label: 'Accueil', fin: true },
  { to: '/apropos', label: 'À propos' },
  { to: '/services', label: 'Services' },
  { to: '/departements', label: 'Départements' },
  { to: '/medecins', label: 'Médecins' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false);
  const navigate = useNavigate();

  const aller = (path) => { setOuvert(false); navigate(path); };

  return (
    <>
      {/* Barre d'information */}
      <div className="topbar">
        <div className="container topbar-in">
          <span><Phone size={13} /> {CONFIG.telephone}</span>
          <span className="urgence"><Siren size={13} /> Urgences : {CONFIG.urgences} — 24h/24</span>
          <span><Clock size={13} /> {CONFIG.horaires}</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-in">
          <Link to="/" className="logo" onClick={() => setOuvert(false)}>
            <div className="logo-embleme"><Cross size={24} /></div>
            <div className="logo-texte">
              <h1>{CONFIG.nom}</h1>
              <span>Établissement hospitalier</span>
            </div>
          </Link>

          <button className="burger" onClick={() => setOuvert(!ouvert)} aria-label="Menu">
            {ouvert ? <X size={26} /> : <Menu size={26} />}
          </button>

          <ul className={`nav-links${ouvert ? ' ouvert' : ''}`}>
            <li>
              <button className="nav-liens-fermer" onClick={() => setOuvert(false)}>
                <span>Menu</span><X size={24} />
              </button>
            </li>
            {LIENS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.fin}
                  className={({ isActive }) => (isActive ? 'actif' : '')}
                  onClick={() => setOuvert(false)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            {/* CTA visibles dans le menu mobile */}
            <div className="menu-mobile-ctas">
              <button className="btn" onClick={() => aller('/rendez-vous')}>
                Prendre rendez-vous
              </button>
              <button className="btn btn-secondaire" onClick={() => aller('/login')}>
                <LogIn size={16} /> Espace personnel
              </button>
            </div>
          </ul>

          <div className="nav-actions">
            <button className="btn btn-secondaire" onClick={() => navigate('/login')}>
              <LogIn size={16} /> Espace personnel
            </button>
            <button className="btn" onClick={() => navigate('/rendez-vous')}>
              Rendez-vous
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
