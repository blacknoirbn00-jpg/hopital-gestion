import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import Login from './pages/auth/Login';

// Pages admin chargées à la demande (code splitting)
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Patients = lazy(() => import('./pages/admin/Patients'));
const PatientDetail = lazy(() => import('./pages/admin/PatientDetail'));
const Consultations = lazy(() => import('./pages/admin/Consultations'));
const Prescriptions = lazy(() => import('./pages/admin/Prescriptions'));
const Utilisateurs = lazy(() => import('./pages/admin/Utilisateurs'));

import Accueil from './pages/public/Accueil';
import APropos from './pages/public/APropos';
import Services from './pages/public/Services';
import ServiceDetail from './pages/public/ServiceDetail';
import Departements from './pages/public/Departements';
import Medecins from './pages/public/Medecins';
import RendezVous from './pages/public/RendezVous';
import Actualites from './pages/public/Actualites';
import ActualiteDetail from './pages/public/ActualiteDetail';
import Contact from './pages/public/Contact';

// /login : si déjà connecté, retour au dashboard
function PageLogin() {
  const { utilisateur } = useAuth();
  if (utilisateur) return <Navigate to="/admin" replace />;
  return <Login />;
}

// Protège les routes /admin : sans session → /login (avec retour à la
// page demandée) ; rôle non autorisé → /admin.
function RouteProtegee({ children, rolesAutorises }) {
  const { utilisateur } = useAuth();
  const location = useLocation();
  if (!utilisateur) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (rolesAutorises && !rolesAutorises.includes(utilisateur.role)) {
    return <Navigate to="/admin" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="chargement-page">Chargement…</div>}>
          <Routes>
            {/* ===== Site public ===== */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Accueil />} />
              <Route path="/apropos" element={<APropos />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:id" element={<ServiceDetail />} />
              <Route path="/departements" element={<Departements />} />
              <Route path="/medecins" element={<Medecins />} />
              <Route path="/rendez-vous" element={<RendezVous />} />
              <Route path="/actualites" element={<Actualites />} />
              <Route path="/actualites/:id" element={<ActualiteDetail />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* ===== Connexion ===== */}
            <Route path="/login" element={<PageLogin />} />

            {/* ===== Espace privé ===== */}
            <Route
              path="/admin"
              element={
                <RouteProtegee>
                  <AdminLayout />
                </RouteProtegee>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="patients" element={<Patients />} />
              <Route path="patients/:id" element={<PatientDetail />} />
              <Route path="consultations" element={<Consultations />} />
              <Route path="prescriptions" element={
                <RouteProtegee rolesAutorises={['Administrateur', 'Medecin']}>
                  <Prescriptions />
                </RouteProtegee>
              } />
              <Route path="utilisateurs" element={<Utilisateurs />} />
            </Route>

            <Route path="*" element={<Accueil />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
