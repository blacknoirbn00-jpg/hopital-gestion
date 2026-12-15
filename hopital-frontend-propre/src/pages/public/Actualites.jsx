import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ACTUALITES } from '../../data/contenu';
import { Card } from '../../components/ui';

const PAR_PAGE = 3;

export default function Actualites() {
  const [page, setPage] = useState(1);
  const [categorie, setCategorie] = useState('');

  const categories = useMemo(() => [...new Set(ACTUALITES.map((a) => a.categorie))], []);
  const filtrees = categorie ? ACTUALITES.filter((a) => a.categorie === categorie) : ACTUALITES;

  const totalPages = Math.ceil(filtrees.length / PAR_PAGE);
  const pageCourante = Math.min(page, totalPages || 1);
  const debut = (pageCourante - 1) * PAR_PAGE;
  const items = filtrees.slice(debut, debut + PAR_PAGE);

  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">Actualités</span>
          <h1>Actualités</h1>
          <p>Les dernières nouvelles de Foyer Saint Camille.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filtre-barre" style={{ maxWidth: 400, marginBottom: 30 }}>
            <div className="form-groupe">
              <label>Catégorie</label>
              <select className="input" value={categorie} onChange={(e) => { setCategorie(e.target.value); setPage(1); }}>
                <option value="">Toutes</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grille grille-3">
            {items.map((a) => (
              <Link key={a.id} to={`/actualites/${a.id}`} style={{ color: 'inherit' }}>
                <Card>
                  <span className="badge badge-rouge">{a.categorie}</span>
                  <h3 style={{ marginTop: 10 }}>{a.titre}</h3>
                  <p>{a.resume}</p>
                  <p style={{ fontSize: '.8rem', marginTop: 12, color: 'var(--gris)' }}>
                    {new Date(a.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </Card>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button disabled={pageCourante === 1} onClick={() => setPage(pageCourante - 1)}>← Précédent</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} className={pageCourante === i + 1 ? 'actif' : ''} onClick={() => setPage(i + 1)}>
                  {i + 1}
                </button>
              ))}
              <button disabled={pageCourante === totalPages} onClick={() => setPage(pageCourante + 1)}>Suivant →</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
