import { useCallback, useEffect, useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { utilisateursService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { Button, PageHeader, Spinner, Alert, Modal, ConfirmModal, EmptyState, Badge } from '../../components/ui';

const CHAMPS_VIDES = { nomUtilisateur: '', motPasse: '', role: 'Secretaire' };
const ROLES = ['Administrateur', 'Medecin', 'Secretaire'];
const PAR_PAGE = 8;

export default function Utilisateurs() {
  const { utilisateur: courant } = useAuth();
  const [users, setUsers] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [role, setRole] = useState('');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // 'creer' | utilisateur
  const [aSupprimer, setASupprimer] = useState(null);
  const [suppression, setSuppression] = useState(false);

  const estAdmin = courant?.role === 'Administrateur';

  const charger = useCallback(async () => {
    setChargement(true);
    setErreur('');
    try {
      setUsers(await utilisateursService.lister(role || undefined));
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }, [role]);

  useEffect(() => { charger(); }, [charger]);

  const filtres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      `${u.nomUtilisateur} ${u.role}`.toLowerCase().includes(q)
    );
  }, [users, recherche]);

  const totalPages = Math.max(1, Math.ceil(filtres.length / PAR_PAGE));
  const pageCourante = Math.min(page, totalPages);
  const items = filtres.slice((pageCourante - 1) * PAR_PAGE, pageCourante * PAR_PAGE);

  async function confirmerSuppression() {
    setSuppression(true);
    try {
      await utilisateursService.supprimer(aSupprimer.Id_Utilisateur);
      setASupprimer(null);
      charger();
    } catch (err) {
      setErreur(err.message);
      setASupprimer(null);
    } finally {
      setSuppression(false);
    }
  }

  const typeRole = (r) => ({ Administrateur: 'rouge', Medecin: 'bleu', Secretaire: 'vert' }[r] || 'gris');

  return (
    <div>
      <PageHeader
        titre="Utilisateurs"
        sousTitre={`${users.length} compte(s)`}
        actions={estAdmin && (
          <>
            <Button variante="secondaire" onClick={charger} disabled={chargement}>
              <RefreshCw size={16} /> Actualiser
            </Button>
            <Button onClick={() => setModal('creer')}><Plus size={16} /> Nouveau compte</Button>
          </>
        )}
      />

      {!estAdmin && (
        <Alert type="info">Vous consultez les comptes en lecture seule (réservé aux administrateurs pour les modifications).</Alert>
      )}
      {erreur && <Alert type="erreur">{erreur}</Alert>}

      <div className="filtre-barre">
        <div className="form-groupe">
          <label>Recherche</label>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gris)' }} />
            <input
              className="input" style={{ paddingLeft: 36 }} placeholder="Nom d'utilisateur…"
              value={recherche} onChange={(e) => { setRecherche(e.target.value); setPage(1); }}
            />
          </div>
        </div>
        <div className="form-groupe">
          <label>Rôle</label>
          <select className="input" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}>
            <option value="">Tous</option>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      {chargement ? <Spinner /> : items.length === 0 ? (
        <EmptyState message="Aucun utilisateur trouvé." />
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>ID</th><th>Nom d'utilisateur</th><th>Rôle</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {items.map((u) => (
                <tr key={u.Id_Utilisateur}>
                  <td>#{u.Id_Utilisateur}</td>
                  <td>
                    <strong>{u.nomUtilisateur}</strong>
                    {courant?.Id_Utilisateur === u.Id_Utilisateur && (
                      <span className="badge badge-vert" style={{ marginLeft: 8 }}>vous</span>
                    )}
                  </td>
                  <td><Badge type={typeRole(u.role)}>{u.role}</Badge></td>
                  <td>
                    {estAdmin && (
                      <div className="actions-cell">
                        <Button variante="secondaire" className="btn-petit" onClick={() => setModal(u)} title="Modifier">
                          <Pencil size={15} />
                        </Button>
                        <Button
                          variante="danger" className="btn-petit"
                          onClick={() => setASupprimer(u)}
                          disabled={courant?.Id_Utilisateur === u.Id_Utilisateur}
                          title="Supprimer"
                        >
                          <Trash2 size={15} />
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={pageCourante === 1} onClick={() => setPage(pageCourante - 1)}>← Précédent</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i} className={pageCourante === i + 1 ? 'actif' : ''} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
          <button disabled={pageCourante === totalPages} onClick={() => setPage(pageCourante + 1)}>Suivant →</button>
        </div>
      )}

      {modal && estAdmin && (
        <UtilisateurFormModal
          utilisateur={modal === 'creer' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); charger(); }}
        />
      )}

      {aSupprimer && (
        <ConfirmModal
          titre="Supprimer le compte"
          message={`Supprimer le compte « ${aSupprimer.nomUtilisateur} » (${aSupprimer.role}) ?`}
          onConfirm={confirmerSuppression}
          onCancel={() => setASupprimer(null)}
          enCours={suppression}
        />
      )}
    </div>
  );
}

function UtilisateurFormModal({ utilisateur, onClose, onSaved }) {
  const [form, setForm] = useState(utilisateur ? { ...CHAMPS_VIDES, ...utilisateur } : CHAMPS_VIDES);
  const [voir, setVoir] = useState(false);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const set = (champ) => (e) => setForm({ ...form, [champ]: e.target.value });

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    if (!form.nomUtilisateur.trim()) {
      setErreur("Le nom d'utilisateur est requis.");
      return;
    }
    // En modification, motPasse vide = conserver l'ancien (API le gère)
    if (!utilisateur && !form.motPasse) {
      setErreur('Le mot de passe est requis pour un nouveau compte.');
      return;
    }
    setChargement(true);
    try {
      const payload = { nomUtilisateur: form.nomUtilisateur.trim(), role: form.role };
      if (form.motPasse) payload.motPasse = form.motPasse;
      if (utilisateur) await utilisateursService.maj(utilisateur.Id_Utilisateur, payload);
      else await utilisateursService.creer({ ...payload, motPasse: form.motPasse });
      onSaved();
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }

  return (
    <Modal titre={utilisateur ? 'Modifier le compte' : 'Nouveau compte'} onClose={onClose}>
      {erreur && <Alert type="erreur">{erreur}</Alert>}
      <form onSubmit={soumettre}>
        <div className="form-groupe">
          <label>Nom d'utilisateur <span className="obligatoire">*</span></label>
          <input className="input" value={form.nomUtilisateur} onChange={set('nomUtilisateur')} autoComplete="off" />
        </div>
        <div className="form-groupe">
          <label>Rôle</label>
          <select className="input" value={form.role} onChange={set('role')}>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="form-groupe">
          <label>Mot de passe {utilisateur ? <span style={{ color: 'var(--gris)', fontWeight: 400 }}>(laisser vide pour conserver)</span> : <span className="obligatoire">*</span>}</label>
          <div className="login-mot-de-passe">
            <input
              className="input" type={voir ? 'text' : 'password'}
              value={form.motPasse} onChange={set('motPasse')} autoComplete="new-password"
            />
            <button type="button" onClick={() => setVoir(!voir)} aria-label="Afficher">
              {voir ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>
        <div className="form-actions">
          <Button type="button" variante="secondaire" onClick={onClose} disabled={chargement}>Annuler</Button>
          <Button type="submit" disabled={chargement}>{chargement ? 'Enregistrement…' : 'Enregistrer'}</Button>
        </div>
      </form>
    </Modal>
  );
}
