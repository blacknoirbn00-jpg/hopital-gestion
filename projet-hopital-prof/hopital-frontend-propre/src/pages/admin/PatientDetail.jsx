import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';
import { patientsService, consultationsService, prescriptionsService } from '../../services';
import { Card, Spinner, Alert, Button, EmptyState } from '../../components/ui';
import { PatientFormModal } from './Patients';

export default function PatientDetail() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [consultations, setConsultations] = useState([]);
  const [prescriptions, setPrescriptions] = useState({});
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');
  const [edition, setEdition] = useState(false);

  async function charger() {
    setChargement(true);
    setErreur('');
    try {
      const [p, cs] = await Promise.all([
        patientsService.parId(id),
        consultationsService.lister({ Id_Patient: id }),
      ]);
      setPatient(p);
      setConsultations(cs);
      // Prescriptions de chaque consultation du patient
      const pr = {};
      await Promise.all(
        cs.map(async (c) => {
          pr[c.no_Consultation] = await prescriptionsService.lister(c.no_Consultation);
        })
      );
      setPrescriptions(pr);
    } catch (err) {
      setErreur(err.status === 404 ? 'Patient introuvable.' : err.message);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => { charger(); /* eslint-disable-next-line */ }, [id]);

  if (chargement) return <Spinner />;
  if (erreur) return <Alert type="erreur">{erreur}</Alert>;
  if (!patient) return null;

  const champ = (label, valeur) => (
    <div className="form-groupe" style={{ marginBottom: 14 }}>
      <label style={{ fontSize: '.8rem', color: 'var(--gris)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{label}</label>
      <div style={{ fontSize: '.98rem' }}>{valeur || '—'}</div>
    </div>
  );

  const imc = (poids, taille) =>
    poids && taille ? (poids / ((taille / 100) ** 2)).toFixed(1) : null;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <Link to="/admin/patients" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '.9rem' }}>
          <ArrowLeft size={15} /> Retour à la liste
        </Link>
      </div>

      <div className="grid-2-colonnes">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3>Informations personnelles</h3>
            <Button variante="secondaire" className="btn-petit" onClick={() => setEdition(true)}>
              <Pencil size={14} /> Modifier
            </Button>
          </div>
          <div className="grid-2-colonnes">
            {champ('Nom', patient.Nom)}
            {champ('Prénom', patient.Prenom)}
            {champ('Sexe', patient.Sexe)}
            {champ('ID patient', `#${patient.Id_Patient}`)}
            {champ('Téléphone', patient.Tel)}
            {champ('E-mail', patient.Email)}
            {champ('Adresse', patient.Adresse)}
            {champ('Enregistré le', patient.Date_enregistrement ? new Date(patient.Date_enregistrement).toLocaleDateString('fr-FR') : null)}
          </div>
        </Card>

        <Card>
          <h3 style={{ marginBottom: 18 }}>Historique médical</h3>
          {consultations.length === 0 ? (
            <EmptyState message="Aucune consultation enregistrée pour ce patient." />
          ) : (
            consultations.map((c) => {
              const liste = prescriptions[c.no_Consultation] || [];
              return (
                <div key={c.no_Consultation} style={{ borderBottom: '1px solid var(--bordure)', paddingBottom: 18, marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                    <strong>Consultation #{c.no_Consultation}</strong>
                    <span style={{ color: 'var(--gris)', fontSize: '.85rem' }}>
                      {c.Date_Consultation ? new Date(c.Date_Consultation).toLocaleDateString('fr-FR') : '—'}
                    </span>
                  </div>
                  <p style={{ fontSize: '.9rem', marginBottom: 6 }}>
                    <strong>Médecin :</strong> {c.Nom_Prenom_medecin || '—'}
                  </p>
                  {c.Poids && c.Taille_cm && (
                    <p style={{ fontSize: '.9rem', marginBottom: 6 }}>
                      <strong>IMC :</strong> {imc(c.Poids, c.Taille_cm)}
                      <span style={{ color: 'var(--gris)' }}> ({c.Poids} kg / {c.Taille_cm} cm)</span>
                    </p>
                  )}
                  {c.Diagnostique && (
                    <p style={{ fontSize: '.9rem', marginBottom: 6 }}>
                      <strong>Diagnostic :</strong> {c.Diagnostique}
                    </p>
                  )}
                  {liste.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <strong style={{ fontSize: '.85rem' }}>Prescriptions :</strong>
                      <ul style={{ margin: '6px 0 0 18px', fontSize: '.88rem', color: 'var(--gris)' }}>
                        {liste.map((pr, i) => <li key={i}>{pr.prescription}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </Card>
      </div>

      {edition && (
        <PatientFormModal
          patient={patient}
          onClose={() => setEdition(false)}
          onSaved={() => { setEdition(false); charger(); }}
        />
      )}
    </div>
  );
}
