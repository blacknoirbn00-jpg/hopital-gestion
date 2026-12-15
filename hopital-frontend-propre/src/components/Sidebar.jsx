import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Stethoscope, FileText,
  UserCog, LogOut, Cross,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CONFIG } from '../data/contenu';

// Menu privé — uniquement les modules connectés à l'API.
// `roles` : rôles autorisés à voir le lien (omission = tous les rôles).
const TOUS = ['Administrateur', 'Medecin', 'Secretaire'];
const GROUPES = [
  {
    titre: 'Général',
    liens: [{ to: '/admin', label: 'Tableau de bord', icone: LayoutDashboard, fin: true, roles: TOUS }],
  },
  {
    titre: 'Gestion médicale',
    liens: [
      { to: '/admin/patients', label: 'Patients', icone: Users, roles: TOUS },
      { to: '/admin/consultations', label: 'Consultations', icone: Stethoscope, roles: TOUS },
      { to: '/admin/prescriptions', label: 'Prescriptions', icone: FileText, roles: ['Administrateur', 'Medecin'] },
    ],
  },
  {
    titre: 'Système',
    liens: [
      { to: '/admin/utilisateurs', label: 'Utilisateurs', icone: UserCog, roles: TOUS },
    ],
  },
];

export default function Sidebar({ ouvert, onFermer }) {
  const { utilisateur, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar${ouvert ? ' ouvert' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-embleme"><Cross size={20} /></div>
        <span>{CONFIG.nom}</span>
      </div>

      {GROUPES.map((g) => (
        <div key={g.titre}>
          <div className="sidebar-groupe">{g.titre}</div>
          {g.liens.filter((l) => l.roles.includes(utilisateur?.role)).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.fin}
              className={({ isActive }) => (isActive ? 'actif' : '')}
              onClick={onFermer}
            >
              <l.icone size={17} />
              {l.label}
            </NavLink>
          ))}
        </div>
      ))}

      <div className="sidebar-compte">
        <div className="sidebar-groupe" style={{ paddingTop: 0 }}>Compte</div>
        <div className="nom">
          <strong>{utilisateur?.nomUtilisateur}</strong>
          <span>{utilisateur?.role}</span>
        </div>
        <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
          <LogOut size={17} /> Déconnexion
        </a>
      </div>
    </aside>
  );
}
