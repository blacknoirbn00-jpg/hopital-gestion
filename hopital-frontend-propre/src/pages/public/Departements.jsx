import { Users } from 'lucide-react';
import { DEPARTEMENTS } from '../../data/contenu';
import { Card } from '../../components/ui';

export default function Departements() {
  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">Organisation</span>
          <h1>Départements</h1>
          <p>Nos pôles médicaux et leurs services associés.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grille grille-3">
            {DEPARTEMENTS.map((d, i) => (
              <Card key={i}>
                <div className="icone-chips"><Users size={24} /></div>
                <h3>{d.nom}</h3>
                <p>{d.description}</p>
                <p style={{ marginTop: 12, fontSize: '.85rem' }}>
                  <strong>Responsable :</strong> {d.responsable}
                </p>
                <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {d.services.map((s) => (
                    <span key={s} className="badge badge-gris">{s}</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
