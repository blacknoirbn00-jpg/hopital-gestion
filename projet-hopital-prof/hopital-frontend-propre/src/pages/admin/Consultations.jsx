import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Eye, Pencil, Trash2, RefreshCw } from 'lucide-react';
import { consultationsService, patientsService, prescriptionsService } from '../../services';
import { Button, PageHeader, Spinner, Alert, Modal, ConfirmModal, EmptyState, Badge } from '../../components/ui';

const CHAMPS_VIDES = {
  Id_Patient: '', Nom_Prenom_medecin: '', Telephone: '',
  Poids: '', Taille_cm: '', Diagnostique: '', Date_Consultation: '',
};
const PAR_PAGE = 8;

export default function Consultations() {
  const [consultations, setConsultations] = useState([]);
  const [patients, setPatients] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');
  const [filtrePatient, setFiltrePatient] = useState('');
  const [filtreDate, setFiltreDate] = useState('');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // 'creer' | consultation
  const [detail, setDetail] = useState(null); // consultation + prescriptions
  const [aSupprimer, setASupprimer] = useState(null);
  const [suppression, setSuppression] = useState(false);

  async function charger() {
    setChargement(true);
    setErreur('');
    try {
      const [cs, ps] = await Promise.all([
        consultationsService.lister({
          Id_Patient: filtrePatient || undefined,
          Date_Consultation: filtreDate || undefined,
        }),
        patientsService.lister(),
      ]);
      setConsultations(cs);
      setPatients(ps);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => { charger(); /* eslint-disable-next-line */ }, [filtrePatient, filtreDate]);

  const filtres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    if (!q) return consultations;
    return consultations.filter((c) =>
      `${c.Nom || ''} ${c.Prenom || ''} ${c.Nom_Prenom_medecin || ''} ${c.Diagnostique || ''}`
        .toLowerCase().includes(q)
    );
  }, [consultations, recherche]);

  const totalPages = Math.max(1, Math.ceil(filtres.length / PAR_PAGE));
  const pageCourante = Math.min(page, totalPages);
  const items = filtres.slice((pageCourante - 1) * PAR_PAGE, pageCourante * PAR_PAGE);

  async function voirDetail(c) {
    try {
      const prescriptions = await prescriptionsService.lister(c.no_Consultation);
      setDetail({ ...c, prescriptions });
    } catch (err) {
      setErreur(err.message);
    }
  }

  async function confirmerSuppression() {
    setSuppression(true);
    try {
      await consultationsService.supprimer(aSupprimer.no_Consultation);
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
        titre="Consultations"
        sousTitre={`${consultations.length} consultation(s)`}
        actions={
          <>
            <Button variante="secondaire" onClick={charger} disabled={chargement}>
              <RefreshCw size={16} /> Actualiser
            </Button>
            <Button onClick={() => setModal('creer')}><Plus size={16} /> Nouvelle consultation</Button>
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
              className="input" style={{ paddingLeft: 36 }}
              placeholder="Patient, médecin, diagnostic…"
              value={recherche} onChange={(e) => { setRecherche(e.target.value); setPage(1); }}
            />
          </div>
        </div>
        <div className="form-groupe">
          <label>Patient</label>
          <select className="input" value={filtrePatient} onChange={(e) => { setFiltrePatient(e.target.value); setPage(1); }}>
            <option value="">Tous</option>
            {patients.map((p) => <option key={p.Id_Patient} value={p.Id_Patient}>{p.Prenom} {p.Nom}</option>)}
          </select>
        </div>
        <div className="form-groupe">
          <label>Date</label>
          <input className="input" type="date" value={filtreDate} onChange={(e) => { setFiltreDate(e.target.value); setPage(1); }} />
        </div>
      </div>

      {chargement ? <Spinner /> : items.length === 0 ? (
        <EmptyState message="Aucune consultation trouvée." />
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>N°</th><th>Patient</th><th>Médecin</th><th>Date</th>
                <th>Poids / Taille</th><th>IMC</th><th>Diagnostic</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((c) => {
                const imc = c.Poids && c.Taille_cm
                  ? (c.Poids / ((c.Taille_cm / 100) ** 2)).toFixed(1) : '—';
                return (
                  <tr key={c.no_Consultation}>
                    <td>#{c.no_Consultation}</td>
                    <td><strong>{c.Prenom} {c.Nom}</strong></td>
                    <td>{c.Nom_Prenom_medecin || '—'}</td>
                    <td>{c.Date_Consultation ? new Date(c.Date_Consultation).toLocaleDateString('fr-FR') : '—'}</td>
                    <td>{c.Poids ? `${c.Poids} kg / ${c.Taille_cm} cm` : '—'}</td>
                    <td><Badge type="bleu">{imc}</Badge></td>
                    <td>{c.Diagnostique || '—'}</td>
                    <td>
                      <div className="actions-cell">
                        <Button variante="secondaire" className="btn-petit" onClick={() => voirDetail(c)} title="Détail + prescriptions">
                          <Eye size={15} />
                        </Button>
                        <Button variante="secondaire" className="btn-petit" onClick={() => setModal(c)} title="Modifier">
                          <Pencil size={15} />
                        </Button>
                        <Button variante="danger" className="btn-petit" onClick={() => setASupprimer(c)} title="Supprimer">
                          <Trash2 size={15} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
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
        <ConsultationFormModal
          consultation={modal === 'creer' ? null : modal}
          patients={patients}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); charger(); }}
        />
      )}

      {detail && (
        <ConsultationDetailModal
          consultation={detail}
          onClose={() => setDetail(null)}
        />
      )}

      {aSupprimer && (
        <ConfirmModal
          titre="Supprimer la consultation"
          message={`Supprimer la consultation #${aSupprimer.no_Consultation} de ${aSupprimer.Prenom} ${aSupprimer.Nom} ? Les prescriptions associées seront aussi supprimées.`}
          onConfirm={confirmerSuppression}
          onCancel={() => setASupprimer(null)}
          enCours={suppression}
        />
      )}
    </div>
  );
}

// Détail d'une consultation + ses prescriptions
function ConsultationDetailModal({ consultation: c, onClose }) {
  const imc = c.Poids && c.Taille_cm ? (c.Poids / ((c.Taille_cm / 100) ** 2)).toFixed(1) : null;
  const ligne = (label, valeur) => (
    <p style={{ fontSize: '.92rem', marginBottom: 8 }}><strong>{label} :</strong> {valeur || '—'}</p>
  );

  return (
    <Modal titre={`Consultation #${c.no_Consultation}`} onClose={onClose} grand>
      {ligne('Patient', `${c.Prenom} ${c.Nom}`)}
      {ligne('Sexe', c.Sexe)}
      {ligne('Téléphone patient', c.Tel_Patient)}
      {ligne('Médecin', c.Nom_Prenom_medecin)}
      {ligne('Téléphone médecin', c.Telephone)}
      {ligne('Date', c.Date_Consultation ? new Date(c.Date_Consultation).toLocaleDateString('fr-FR') : null)}
      {ligne('Poids / Taille', c.Poids ? `${c.Poids} kg / ${c.Taille_cm} cm` : null)}
      {ligne('IMC', imc)}
      {ligne('Diagnostic', c.Diagnostique)}

      <h4 style={{ margin: '18px 0 10px' }}>Prescriptions ({c.prescriptions.length})</h4>
      {c.prescriptions.length === 0 ? (
        <p style={{ color: 'var(--gris)', fontSize: '.9rem' }}>Aucune prescription.</p>
      ) : (
        <ul style={{ marginLeft: 20, fontSize: '.92rem' }}>
          {c.prescriptions.map((p, i) => <li key={i} style={{ marginBottom: 6 }}>{p.prescription}</li>)}
        </ul>
      )}

      <div className="form-actions">
        <Button variante="secondaire" onClick={onClose}>Fermer</Button>
      </div>
    </Modal>
  );
}

// Formulaire de création / modification (champs = noms exacts de l'API)
export function ConsultationFormModal({ consultation, patients, onClose, onSaved }) {
  const [form, setForm] = useState(consultation ? { ...CHAMPS_VIDES, ...consultation } : CHAMPS_VIDES);
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const set = (champ) => (e) => setForm({ ...form, [champ]: e.target.value });

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    if (!form.Id_Patient) {
      setErreur('Veuillez sélectionner un patient.');
      return;
    }
    setChargement(true);
    try {
      const payload = {
        Id_Patient: Number(form.Id_Patient),
        Nom_Prenom_medecin: form.Nom_Prenom_medecin,
        Telephone: form.Telephone,
        Poids: form.Poids === '' ? null : Number(form.Poids),
        Taille_cm: form.Taille_cm === '' ? null : Number(form.Taille_cm),
        Diagnostique: form.Diagnostique,
        Date_Consultation: form.Date_Consultation || new Date().toISOString().slice(0, 10),
      };
      if (consultation) await consultationsService.maj(consultation.no_Consultation, payload);
      else await consultationsService.creer(payload);
      onSaved();
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }

  const imc = form.Poids && form.Taille_cm
    ? (Number(form.Poids) / ((Number(form.Taille_cm) / 100) ** 2)).toFixed(1) : null;

  return (
    <Modal titre={consultation ? 'Modifier la consultation' : 'Nouvelle consultation'} onClose={onClose} grand>
      {erreur && <Alert type="erreur">{erreur}</Alert>}
      <form onSubmit={soumettre}>
        <div className="form-groupe">
          <label>Patient <span className="obligatoire">*</span></label>
          <select className="input" value={form.Id_Patient} onChange={set('Id_Patient')} required>
            <option value="">— Choisir un patient —</option>
            {patients.map((p) => (
              <option key={p.Id_Patient} value={p.Id_Patient}>{p.Prenom} {p.Nom} (#{p.Id_Patient})</option>
            ))}
          </select>
        </div>
        <div className="grid-2-colonnes">
          <div className="form-groupe">
            <label>Nom du médecin</label>
            <input className="input" value={form.Nom_Prenom_medecin || ''} onChange={set('Nom_Prenom_medecin')} placeholder="Dr. …" />
          </div>
          <div className="form-groupe">
            <label>Téléphone médecin</label>
            <input className="input" value={form.Telephone || ''} onChange={set('Telephone')} />
          </div>
        </div>
        <div className="grid-2-colonnes">
          <div className="form-groupe">
            <label>Poids (kg)</label>
            <input className="input" type="number" step="0.1" min="0" value={form.Poids ?? ''} onChange={set('Poids')} />
          </div>
          <div className="form-groupe">
            <label>Taille (cm)</label>
            <input className="input" type="number" step="0.1" min="0" value={form.Taille_cm ?? ''} onChange={set('Taille_cm')} />
          </div>
        </div>
        {imc && (
          <Alert type="info">IMC calculé : <strong>{imc}</strong></Alert>
        )}
        <div className="form-groupe">
          <label>Date de consultation</label>
          <input className="input" type="date" value={form.Date_Consultation || ''} onChange={set('Date_Consultation')} />
        </div>
        <div className="form-groupe">
          <label>Diagnostic</label>
          <textarea className="input" value={form.Diagnostique || ''} onChange={set('Diagnostique')} />
        </div>
        <div className="form-actions">
          <Button type="button" variante="secondaire" onClick={onClose} disabled={chargement}>Annuler</Button>
          <Button type="submit" disabled={chargement}>{chargement ? 'Enregistrement…' : 'Enregistrer'}</Button>
        </div>
      </form>
    </Modal>
  );
}
