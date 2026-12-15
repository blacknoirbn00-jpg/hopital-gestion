import { useMemo, useState } from 'react';
import { Search, CalendarDays } from 'lucide-react';
import { MEDECINS } from '../../data/contenu';
import { Card } from '../../components/ui';
import { useNavigate } from 'react-router-dom';

export default function Medecins() {
  const [recherche, setRecherche] = useState('');
  const [specialite, setSpecialite] = useState('');
  const navigate = useNavigate();

  const specialites = useMemo(
    () => [...new Set(MEDECINS.map((m) => m.specialite))],
    []
  );

  const filtres = MEDECINS.filter((m) => {
    const okRecherche =
      !recherche ||
      m.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      m.specialite.toLowerCase().includes(recherche.toLowerCase());
    const okSpec = !specialite || m.specialite === specialite;
    return okRecherche && okSpec;
  });

  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">L'équipe</span>
          <h1>Nos médecins</h1>
          <p>Des spécialistes dédiés à votre santé.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filtre-barre" style={{ maxWidth: 720, margin: '0 auto 36px' }}>
            <div className="form-groupe">
              <label>Recherche</label>
              <div style={{ position: 'relative' }}>
                <Search size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--gris)' }} />
                <input
                  className="input"
                  style={{ paddingLeft: 38 }}
                  placeholder="Nom ou spécialité…"
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                />
              </div>
            </div>
            <div className="form-groupe">
              <label>Spécialité</label>
              <select className="input" value={specialite} onChange={(e) => setSpecialite(e.target.value)}>
                <option value="">Toutes</option>
                {specialites.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {filtres.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--gris)' }}>Aucun médecin ne correspond à votre recherche.</p>
          ) : (
            <div className="grille grille-3">
              {filtres.map((m, i) => (
                <Card key={i}>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 14 }}>
                    <div className="icone-cercle" style={{ background: 'var(--rouge)', width: 56, height: 56, fontSize: '1rem' }}>
                      {m.nom.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem' }}>{m.nom}</h3>
                      <p style={{ color: 'var(--rouge)', fontWeight: 600, fontSize: '.82rem' }}>{m.specialite}</p>
                    </div>
                  </div>
                  <p>{m.bio}</p>
                  <p style={{ marginTop: 10, fontSize: '.85rem', color: 'var(--gris)' }}>
                    <strong>Département :</strong> {m.departement}
                  </p>
                  <p style={{ fontSize: '.85rem', color: 'var(--gris)' }}>
                    <strong>Disponibilités :</strong> sur rendez-vous
                  </p>
                  <button className="btn btn-petit" style={{ marginTop: 14 }} onClick={() => navigate('/rendez-vous')}>
                    <CalendarDays size={15} /> Demander un rendez-vous
                  </button>
                </Card>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  );
}
