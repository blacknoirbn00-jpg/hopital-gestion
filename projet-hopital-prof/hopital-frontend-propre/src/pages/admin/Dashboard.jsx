import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Stethoscope, FileText, CalendarCheck, ArrowRight, Activity } from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { patientsService, consultationsService, prescriptionsService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { StatCard, Card, Spinner, Alert } from '../../components/ui';

const COULEURS = ['#B5122A', '#7D0B1D', '#d6455c', '#f0a3ae'];

export default function Dashboard() {
  const { utilisateur } = useAuth();
  const [patients, setPatients] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function charger() {
      try {
        const [p, c, pr] = await Promise.all([
          patientsService.lister(),
          consultationsService.lister(),
          prescriptionsService.lister(),
        ]);
        setPatients(p);
        setConsultations(c);
        setPrescriptions(pr);
      } catch (err) {
        setErreur(err.message);
      } finally {
        setChargement(false);
      }
    }
    charger();
  }, []);

  const stats = useMemo(() => {
    const aujourd = new Date().toISOString().slice(0, 10);
    return {
      patients: patients.length,
      nouveaux: patients.filter((p) => (p.Date_enregistrement || '').startsWith(aujourd)).length,
      consultations: consultations.length,
      consultationsJour: consultations.filter((c) => c.Date_Consultation === aujourd).length,
      prescriptions: prescriptions.length,
    };
  }, [patients, consultations, prescriptions]);

  // Répartition par sexe
  const parSexe = useMemo(() => {
    const map = {};
    patients.forEach((p) => { map[p.Sexe] = (map[p.Sexe] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [patients]);

  // Consultations des 7 derniers jours
  const parJour = useMemo(() => {
    const map = {};
    consultations.forEach((c) => {
      const d = (c.Date_Consultation || '').slice(0, 10);
      if (d) map[d] = (map[d] || 0) + 1;
    });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-7)
      .map(([date, nb]) => ({ date: date.slice(5), nb }));
  }, [consultations]);

  const dernieres = consultations.slice(0, 5);

  if (chargement) return <Spinner />;
  if (erreur) return <Alert type="erreur">{erreur}</Alert>;

  return (
    <div>
      <div className="alert alert-info" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Activity size={18} />
        Bienvenue, <strong>{utilisateur?.nomUtilisateur}</strong> ({utilisateur?.role}).
        Voici un aperçu de l'activité de l'établissement.
      </div>

      <div className="stat-grid">
        <StatCard icone={<Users size={24} />} valeur={stats.patients} label="Patients enregistrés" couleur="#B5122A" />
        <StatCard icone={<Users size={24} />} valeur={stats.nouveaux} label="Nouveaux aujourd'hui" couleur="#7D0B1D" />
        <StatCard icone={<Stethoscope size={24} />} valeur={stats.consultations} label="Consultations" couleur="#d6455c" />
        <StatCard icone={<CalendarCheck size={24} />} valeur={stats.consultationsJour} label="Consultations du jour" couleur="#2563eb" />
        <StatCard icone={<FileText size={24} />} valeur={stats.prescriptions} label="Prescriptions" couleur="#d97706" />
      </div>

      <div className="grid-2-colonnes">
        <Card>
          <h3 style={{ marginBottom: 16 }}>Répartition des patients par sexe</h3>
          {parSexe.length === 0 ? (
            <p style={{ color: 'var(--gris)' }}>Aucune donnée.</p>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={parSexe} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                  {parSexe.map((_, i) => <Cell key={i} fill={COULEURS[i % COULEURS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card>
          <h3 style={{ marginBottom: 16 }}>Consultations par date</h3>
          {parJour.length === 0 ? (
            <p style={{ color: 'var(--gris)' }}>Aucune donnée.</p>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={parJour}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" fontSize={12} />
                <YAxis allowDecimals={false} fontSize={12} />
                <Tooltip />
                <Bar dataKey="nb" fill="#B5122A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>

      <Card style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 16 }}>Activité récente — dernières consultations</h3>
        {dernieres.length === 0 ? (
          <p style={{ color: 'var(--gris)' }}>Aucune consultation enregistrée.</p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>N°</th><th>Patient</th><th>Médecin</th><th>Date</th><th>Diagnostic</th></tr>
              </thead>
              <tbody>
                {dernieres.map((c) => (
                  <tr key={c.no_Consultation}>
                    <td>#{c.no_Consultation}</td>
                    <td>{c.Prenom} {c.Nom}</td>
                    <td>{c.Nom_Prenom_medecin}</td>
                    <td>{c.Date_Consultation ? new Date(c.Date_Consultation).toLocaleDateString('fr-FR') : '—'}</td>
                    <td>{c.Diagnostique || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div style={{ marginTop: 18 }}>
          <Link to="/admin/consultations" className="btn btn-secondaire btn-petit">
            Voir toutes les consultations <ArrowRight size={15} />
          </Link>
        </div>
      </Card>
    </div>
  );
}
