import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../../data/contenu';
import { IconeService } from '../../components/Icones';
import { Card } from '../../components/ui';

export default function Services() {
  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">Nos soins</span>
          <h1>Services médicaux</h1>
          <p>Une gamme complète de soins pour toute la famille.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grille grille-3">
            {SERVICES.map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} style={{ color: 'inherit' }}>
                <Card>
                  <div className="icone-chips"><IconeService nom={s.icone} size={26} /></div>
                  <h3>{s.nom}</h3>
                  <p>{s.description}</p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: '.85rem', fontWeight: 600 }}>
                    Voir le service <ArrowRight size={14} />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
          <p style={{ textAlign: 'center', color: 'var(--gris)', marginTop: 36, fontSize: '.88rem' }}>
            * Liste indicative — disponibilité des services soumise à confirmation par l'établissement.
          </p>
        </div>
      </section>
    </>
  );
}
