import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Phone } from 'lucide-react';
import { SERVICES, MEDECINS, CONFIG } from '../../data/contenu';
import { IconeService } from '../../components/Icones';
import { Card, Badge } from '../../components/ui';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.id === id);

  if (!service) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Service introuvable</h2>
          <Link to="/services" className="btn" style={{ marginTop: 20 }}>Retour aux services</Link>
        </div>
      </section>
    );
  }

  const medecins = MEDECINS.filter((m) =>
    service.nom.toLowerCase().split(' ')[0] === m.specialite.toLowerCase().split(' ')[0]
  );

  return (
    <>
      <div className="page-titre">
        <div className="container">
          <button className="btn btn-secondaire btn-petit" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
            <ArrowLeft size={15} /> Retour
          </button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div className="icone-chips" style={{ margin: 0, width: 60, height: 60, borderRadius: 18 }}>
              <IconeService nom={service.icone} size={30} />
            </div>
            <h1>{service.nom}</h1>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={{ marginBottom: 14 }}>Présentation</h2>
          <p style={{ color: 'var(--gris)', marginBottom: 24 }}>{service.details}</p>

          <div className="grille grille-2" style={{ marginBottom: 32 }}>
            <Card>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={18} style={{ color: 'var(--rouge)' }} /> Horaires
              </h3>
              <p>{CONFIG.horaires}</p>
            </Card>
            <Card>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={18} style={{ color: 'var(--rouge)' }} /> Contact
              </h3>
              <p>{CONFIG.telephone}</p>
            </Card>
          </div>

          {medecins.length > 0 && (
            <>
              <h2 style={{ marginBottom: 16 }}>Personnel associé</h2>
              <div className="grille grille-3" style={{ marginBottom: 32 }}>
                {medecins.map((m, i) => (
                  <Card key={i}>
                    <div className="icone-cercle" style={{ background: 'var(--rouge)', marginBottom: 12 }}>
                      {m.nom.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')}
                    </div>
                    <h3 style={{ fontSize: '1rem' }}>{m.nom}</h3>
                    <p style={{ color: 'var(--rouge)', fontWeight: 600, fontSize: '.82rem' }}>{m.specialite}</p>
                  </Card>
                ))}
              </div>
            </>
          )}

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => navigate('/rendez-vous')}>Demander un rendez-vous</button>
            <Link to="/contact" className="btn btn-secondaire">Nous contacter</Link>
          </div>
          <Badge type="gris" >Disponibilité du service soumise à confirmation</Badge>
        </div>
      </section>
    </>
  );
}
