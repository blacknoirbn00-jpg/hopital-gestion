import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Cross, Eye, EyeOff, LogIn, Phone, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { CONFIG } from '../../data/contenu';
import { Alert } from '../../components/ui';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ nomUtilisateur: '', motPasse: '' });
  const [voir, setVoir] = useState(false);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const dest = location.state?.from?.pathname || '/admin';

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    setChargement(true);
    try {
      await login(form.nomUtilisateur.trim(), form.motPasse);
      navigate(dest, { replace: true });
    } catch (err) {
      setErreur(err.message || 'Erreur de connexion');
    } finally {
      setChargement(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-carte">
        {/* Panneau branding */}
        <div className="login-panneau">
          <div className="logo-embleme"><Cross size={30} /></div>
          <h2>{CONFIG.nom}</h2>
          <p>{CONFIG.slogan}. Espace réservé au personnel hospitalier autorisé.</p>
          <div className="coord">
            <span><Phone size={15} /> {CONFIG.telephone}</span>
            <span><Mail size={15} /> {CONFIG.email}</span>
            <span><ShieldCheck size={15} /> Connexion sécurisée — accès par rôle</span>
          </div>
        </div>

        {/* Formulaire */}
        <div className="login-form">
          <h3>Connexion</h3>
          <p className="sous-titre">Entrez vos identifiants pour accéder à l'espace de gestion.</p>

          {erreur && <Alert type="erreur">{erreur}</Alert>}

          <form onSubmit={soumettre}>
            <div className="form-groupe">
              <label>Nom d'utilisateur</label>
              <input
                className="input"
                autoComplete="username"
                value={form.nomUtilisateur}
                onChange={(e) => setForm({ ...form, nomUtilisateur: e.target.value })}
                required
              />
            </div>
            <div className="form-groupe">
              <label>Mot de passe</label>
              <div className="login-mot-de-passe">
                <input
                  className="input"
                  type={voir ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.motPasse}
                  onChange={(e) => setForm({ ...form, motPasse: e.target.value })}
                  required
                />
                <button type="button" onClick={() => setVoir(!voir)} aria-label={voir ? 'Masquer' : 'Afficher'}>
                  {voir ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn" style={{ width: '100%' }} disabled={chargement}>
              {chargement ? 'Connexion…' : <><LogIn size={17} /> Se connecter</>}
            </button>
          </form>
          <div className="login-retour">
            <Link to="/">← Retour au site public</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
