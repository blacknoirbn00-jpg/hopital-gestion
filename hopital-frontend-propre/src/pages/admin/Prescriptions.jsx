import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Printer, RefreshCw } from 'lucide-react';
import { consultationsService, prescriptionsService } from '../../services';
import { Button, PageHeader, Spinner, Alert, Modal, ConfirmModal, EmptyState } from '../../components/ui';
import { CONFIG } from '../../data/contenu';

export default function Prescriptions() {
  const [consultations, setConsultations] = useState([]);
  const [noConsultation, setNoConsultation] = useState('');
  const [prescriptions, setPrescriptions] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [chargementPr, setChargementPr] = useState(false);
  const [erreur, setErreur] = useState('');
  const [modal, setModal] = useState(null); // 'creer' | prescription à modifier
  const [aSupprimer, setASupprimer] = useState(null);
  const [suppression, setSuppression] = useState(false);

  useEffect(() => {
    consultationsService.lister()
      .then(setConsultations)
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false));
  }, []);

  const consultationCourante = useMemo(
    () => consultations.find((c) => c.no_Consultation === Number(noConsultation)),
    [consultations, noConsultation]
  );

  async function chargerPrescriptions() {
    if (!noConsultation) { setPrescriptions([]); return; }
    setChargementPr(true);
    setErreur('');
    try {
      setPrescriptions(await prescriptionsService.lister(noConsultation));
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargementPr(false);
    }
  }

  useEffect(() => { chargerPrescriptions(); /* eslint-disable-next-line */ }, [noConsultation]);

  async function confirmerSuppression() {
    setSuppression(true);
    try {
      await prescriptionsService.supprimer({
        no_consultation: aSupprimer.no_consultation,
        prescription: aSupprimer.prescription,
      });
      setASupprimer(null);
      chargerPrescriptions();
    } catch (err) {
      setErreur(err.message);
      setASupprimer(null);
    } finally {
      setSuppression(false);
    }
  }

  if (chargement) return <Spinner />;

  return (
    <div>
      <PageHeader
        titre="Prescriptions"
        sousTitre="Ordonnances liées aux consultations"
        actions={
          <Button variante="secondaire" onClick={chargerPrescriptions} disabled={chargementPr || !noConsultation}>
            <RefreshCw size={16} /> Actualiser
          </Button>
        }
      />

      {erreur && <Alert type="erreur">{erreur}</Alert>}

      <div className="filtre-barre" style={{ maxWidth: 560 }}>
        <div className="form-groupe">
          <label>Consultation</label>
          <select className="input" value={noConsultation} onChange={(e) => setNoConsultation(e.target.value)}>
            <option value="">— Choisir une consultation —</option>
            {consultations.map((c) => (
              <option key={c.no_Consultation} value={c.no_Consultation}>
                #{c.no_Consultation} — {c.Prenom} {c.Nom} ({c.Date_Consultation ? new Date(c.Date_Consultation).toLocaleDateString('fr-FR') : 'sans date'})
              </option>
            ))}
          </select>
        </div>
        {noConsultation && (
          <div className="form-groupe">
            <Button onClick={() => setModal('creer')}><Plus size={16} /> Ajouter</Button>
          </div>
        )}
      </div>

      {!noConsultation ? (
        <EmptyState message="Sélectionnez une consultation pour afficher ses prescriptions." />
      ) : chargementPr ? <Spinner /> : prescriptions.length === 0 ? (
        <EmptyState message="Aucune prescription pour cette consultation." />
      ) : (
        <>
          {consultationCourante && (
            <div className="card" style={{ marginBottom: 20 }}>
              <div className="grid-2-colonnes">
                <div>
                  <p style={{ fontSize: '.85rem', color: 'var(--gris)' }}>Patient</p>
                  <strong>{consultationCourante.Prenom} {consultationCourante.Nom}</strong>
                </div>
                <div>
                  <p style={{ fontSize: '.85rem', color: 'var(--gris)' }}>Médecin</p>
                  <strong>{consultationCourante.Nom_Prenom_medecin || '—'}</strong>
                </div>
                <div>
                  <p style={{ fontSize: '.85rem', color: 'var(--gris)' }}>Diagnostic</p>
                  <span>{consultationCourante.Diagnostique || '—'}</span>
                </div>
                <div>
                  <p style={{ fontSize: '.85rem', color: 'var(--gris)' }}>Date</p>
                  <span>{consultationCourante.Date_Consultation ? new Date(consultationCourante.Date_Consultation).toLocaleDateString('fr-FR') : '—'}</span>
                </div>
              </div>
            </div>
          )}

          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>#</th><th>Prescription</th><th>Actions</th></tr></thead>
              <tbody>
                {prescriptions.map((p, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{p.prescription}</td>
                    <td>
                      <div className="actions-cell">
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

          <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
            <Button variante="secondaire" onClick={() => window.print()}>
              <Printer size={16} /> Imprimer l'ordonnance
            </Button>
          </div>
        </>
      )}

      {modal && (
        <PrescriptionFormModal
          prescription={modal === 'creer' ? null : modal}
          noConsultation={Number(noConsultation)}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); chargerPrescriptions(); }}
        />
      )}

      {aSupprimer && (
        <ConfirmModal
          titre="Supprimer la prescription"
          message="Voulez-vous vraiment supprimer cette prescription ?"
          onConfirm={confirmerSuppression}
          onCancel={() => setASupprimer(null)}
          enCours={suppression}
        />
      )}

      {/* Zone d'impression de l'ordonnance */}
      {noConsultation && consultationCourante && (
        <div id="zone-impression">
          <div className="ordonnance">
            <div className="ordonnance-entete">
              <div>
                <h2 style={{ color: 'var(--rouge)' }}>{CONFIG.nom}</h2>
                <p style={{ fontSize: '.85rem', color: 'var(--gris)' }}>{CONFIG.adresse} · {CONFIG.telephone}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <strong>ORDONNANCE</strong>
                <p style={{ fontSize: '.85rem' }}>N° consultation : #{noConsultation}</p>
              </div>
            </div>
            <p><strong>Patient :</strong> {consultationCourante.Prenom} {consultationCourante.Nom}</p>
            <p><strong>Médecin :</strong> {consultationCourante.Nom_Prenom_medecin || '—'}</p>
            <p><strong>Date :</strong> {consultationCourante.Date_Consultation ? new Date(consultationCourante.Date_Consultation).toLocaleDateString('fr-FR') : '—'}</p>
            {consultationCourante.Diagnostique && (
              <p><strong>Diagnostic :</strong> {consultationCourante.Diagnostique}</p>
            )}
            <h4 style={{ margin: '18px 0 10px', borderBottom: '1px solid var(--bordure)', paddingBottom: 6 }}>Prescription</h4>
            <ul style={{ marginLeft: 22 }}>
              {prescriptions.map((p, i) => <li key={i} style={{ marginBottom: 8 }}>{p.prescription}</li>)}
            </ul>
            <div className="ordonnance-zone-sig">
              <div className="zone-sig">
                <div className="ligne">Signature du médecin</div>
              </div>
              <div className="zone-sig">
                <div className="ligne">Cachet de l'établissement</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PrescriptionFormModal({ prescription, noConsultation, onClose, onSaved }) {
  const [texte, setTexte] = useState(prescription ? prescription.prescription : '');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    if (!texte.trim()) {
      setErreur('Le contenu de la prescription est requis.');
      return;
    }
    setChargement(true);
    try {
      if (prescription) {
        // PUT avec ancienne_prescription pour cibler la bonne ligne
        await prescriptionsService.maj({
          no_consultation: noConsultation,
          ancienne_prescription: prescription.prescription,
          prescription: texte.trim(),
        });
      } else {
        await prescriptionsService.creer({
          no_consultation: noConsultation,
          prescription: texte.trim(),
        });
      }
      onSaved();
    } catch (err) {
      setErreur(err.message);
    } finally {
      setChargement(false);
    }
  }

  return (
    <Modal titre={prescription ? 'Modifier la prescription' : 'Nouvelle prescription'} onClose={onClose}>
      {erreur && <Alert type="erreur">{erreur}</Alert>}
      <form onSubmit={soumettre}>
        <div className="form-groupe">
          <label>Contenu de la prescription <span className="obligatoire">*</span></label>
          <textarea
            className="input"
            style={{ minHeight: 140 }}
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
            placeholder="Ex. : Paracétamol 500mg, 1 comprimé 3 fois par jour pendant 5 jours"
            required
          />
        </div>
        <div className="form-actions">
          <Button type="button" variante="secondaire" onClick={onClose} disabled={chargement}>Annuler</Button>
          <Button type="submit" disabled={chargement}>{chargement ? 'Enregistrement…' : 'Enregistrer'}</Button>
        </div>
      </form>
    </Modal>
  );
}
