import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Sidebar from '../components/Sidebar';

const DATE_DU_JOUR = new Date().toLocaleDateString('fr-FR', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});

// Layout de l'espace privé : sidebar + topbar + contenu.
export default function AdminLayout() {
  const [sidebarOuvert, setSidebarOuvert] = useState(false);
  const location = useLocation();

  const TITRES = {
    '/admin': 'Tableau de bord',
    '/admin/patients': 'Gestion des patients',
    '/admin/consultations': 'Consultations',
    '/admin/prescriptions': 'Prescriptions',
    '/admin/utilisateurs': 'Utilisateurs',
  };
  const titre = TITRES[location.pathname] || 'Gestion hospitalière';

  return (
    <div className="admin-layout">
      <Sidebar ouvert={sidebarOuvert} onFermer={() => setSidebarOuvert(false)} />
      {sidebarOuvert && (
        <div className="overlay-mobile visible" onClick={() => setSidebarOuvert(false)} />
      )}
      <div className="admin-main">
        <div className="admin-topbar">
          <button
            className="burger"
            style={{ display: 'block' }}
            onClick={() => setSidebarOuvert(!sidebarOuvert)}
            aria-label="Menu"
          >
            {sidebarOuvert ? <X size={24} /> : <Menu size={24} />}
          </button>
          <h2>{titre}</h2>
          <span className="date">{DATE_DU_JOUR}</span>
        </div>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
