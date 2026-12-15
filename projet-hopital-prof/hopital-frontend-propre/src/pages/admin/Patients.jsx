import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, Pencil, Trash2, RefreshCw } from 'lucide-react';
import { patientsService } from '../../services';
import { Button, PageHeader, Spinner, Alert, Modal, ConfirmModal, EmptyState, Badge } from '../../components/ui';

const CHAMPS_VIDES = { Nom: '', Prenom: '', Sexe: 'Masculin', Tel: '', Adresse: '', Email: '', Date_enregistrement: '' };
const PAR_PAGE = 8;

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [sexe, setSexe] = useState('');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // 'creer' | patient à modifier
  const [aSupprimer, setASupprimer] = useState(null);
  const [suppression, setSuppression] = useState(false);

  async function charger() {
    setChargement(true);
    setErreur('');
    try {
      setPatients(await patientsService.lister(sexe || undefined));
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => { charger(); /* eslint-disable-next-line */ }, [sexe]);

  const filtres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter((p) =>
      `${p.Nom} ${p.Prenom} ${p.Tel || ''} ${p.Email || ''}`.toLowerCase().includes(q)
    );
  }, [patients, recherche]);

  const totalPages = Math.max(1, Math.ceil(filtres.length / PAR_PAGE));
  const pageCourante = Math.min(page, totalPages);
  const items = filtres.slice((pageCourante - 1) * PAR_PAGE, pageCourante * PAR_PAGE);

  async function confirmerSuppression() {
    setSuppression(true);
    try {
      await patientsService.supprimer(aSupprimer.Id_Patient);
      setASupprimer(null);
      charger();
    } catch (err) {
      setErreur(err.message);
      setASupprimer(null);
    } finally {
      setSuppression(false);
    }
  }

  return (
    <div>
      <PageHeader
        titre="Patients"
        sousTitre={`${patients.length} patient(s) enregistré(s)`}
        actions={
          <>
            <Button variante="secondaire" onClick={charger} disabled={chargement}>
              <RefreshCw size={16} /> Actualiser
            </Button>
            <Button onClick={() => setModal('creer')}><Plus size={16} /> Nouveau patient</Button>
          </>
        }
      />

      {erreur && <Alert type="erreur">{erreur}</Alert>}

      <div className="filtre-barre">
        <div className="form-groupe">
          <label>Recherche</label>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gris)' }} />
            <input
              className="input" style={{ paddingLeft: 36 }} placeholder="Nom, prénom, téléphone…"
              value={recherche} onChange={(e) => { setRecherche(e.target.value); setPage(1); }}
            />
          </div>
        </div>
        <div className="form-groupe">
          <label>Sexe</label>
          <select className="input" value={sexe} onChange={(e) => { setSexe(e.target.value); setPage(1); }}>
            <option value="">Tous</option>
            <option value="Masculin">Masculin</option>
            <option value="Feminin">Féminin</option>
          </select>
        </div>
      </div>

      {chargement ? <Spinner /> : items.length === 0 ? (
        <EmptyState message="Aucun patient trouvé." />
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th><th>Nom</th><th>Prénom</th><th>Sexe</th>
                <th>Téléphone</th><th>E-mail</th><th>Enregistré le</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.Id_Patient}>
                  <td>#{p.Id_Patient}</td>
                  <td><strong>{p.Nom}</strong></td>
                  <td>{p.Prenom}</td>
                  <td><Badge type={p.Sexe === 'Masculin' ? 'bleu' : 'rouge'}>{p.Sexe}</Badge></td>
                  <td>{p.Tel || '—'}</td>
                  <td>{p.Email || '—'}</td>
                  <td>{p.Date_enregistrement ? new Date(p.Date_enregistrement).toLocaleDateString('fr-FR') : '—'}</td>
                  <td>
                    <div className="actions-cell">
                      <Link to={`/admin/patients/${p.Id_Patient}`} title="Voir la fiche">
                        <Button variante="secondaire" className="btn-petit"><Eye size={15} /></Button>
                      </Link>
                      <Button variante="secondaire" className="btn-petit" onClick={() => setModal(p)} title="Modifier">
                        <Pencil size={15} />
                      </Button>
                      <Button variante="danger" className="btn-petit" onClick={() => setASupprimer(p)} title="Supprimer">
                        <Trash2 size={15} />
                      </Button>
                    </div>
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

      {modal && (
        <PatientFormModal
          patient={modal === 'creer' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); charger(); }}
        />
      )}

      {aSupprimer && (
        <ConfirmModal
          titre="Supprimer le patient"
          message={`Voulez-vous vraiment supprimer le dossier de ${aSupprimer.Prenom} ${aSupprimer.Nom} ? Cette action est irréversible.`}
          onConfirm={confirmerSuppression}
          onCancel={() => setASupprimer(null)}
          enCours={suppression}
        />
      )}
    </div>
  );
}

// Formulaire de création / modification (champs = noms exacts de l'API)
export function PatientFormModal({ patient, onClose, onSaved }) {
  const [form, setForm] = useState(patient ? { ...CHAMPS_VIDES, ...patient } : CHAMPS_VIDES);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const set = (champ) => (e) => setForm({ ...form, [champ]: e.target.value });

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    if (!form.Nom.trim() || !form.Prenom.trim()) {
      setErreur('Le nom et le prénom sont obligatoires.');
      return;
    }
    setChargement(true);
    try {
      const payload = {
        Nom: form.Nom.trim(),
        Prenom: form.Prenom.trim(),
        Sexe: form.Sexe,
        Tel: form.Tel,
        Adresse: form.Adresse,
        Email: form.Email,
        Date_enregistrement: form.Date_enregistrement || new Date().toISOString().slice(0, 10),
      };
      if (patient) await patientsService.maj(patient.Id_Patient, payload);
      else await patientsService.creer(payload);
      onSaved();
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }

  return (
    <Modal titre={patient ? 'Modifier le patient' : 'Nouveau patient'} onClose={onClose} grand>
      {erreur && <Alert type="erreur">{erreur}</Alert>}
      <form onSubmit={soumettre}>
        <div className="grid-2-colonnes">
          <div className="form-groupe">
            <label>Nom <span className="obligatoire">*</span></label>
            <input className="input" value={form.Nom} onChange={set('Nom')} required />
          </div>
          <div className="form-groupe">
            <label>Prénom <span className="obligatoire">*</span></label>
            <input className="input" value={form.Prenom} onChange={set('Prenom')} required />
          </div>
        </div>
        <div className="grid-2-colonnes">
          <div className="form-groupe">
            <label>Sexe</label>
            <select className="input" value={form.Sexe} onChange={set('Sexe')}>
              <option value="Masculin">Masculin</option>
              <option value="Feminin">Féminin</option>
            </select>
          </div>
          <div className="form-groupe">
            <label>Téléphone</label>
            <input className="input" value={form.Tel || ''} onChange={set('Tel')} placeholder="+509 …" />
          </div>
        </div>
        <div className="form-groupe">
          <label>Adresse</label>
          <input className="input" value={form.Adresse || ''} onChange={set('Adresse')} />
        </div>
        <div className="grid-2-colonnes">
          <div className="form-groupe">
            <label>Adresse e-mail</label>
            <input className="input" type="email" value={form.Email || ''} onChange={set('Email')} />
          </div>
          <div className="form-groupe">
            <label>Date d'enregistrement</label>
            <input className="input" type="date" value={form.Date_enregistrement || ''} onChange={set('Date_enregistrement')} />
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
