import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ACTUALITES } from '../../data/contenu';

export default function ActualiteDetail() {
  const { id } = useParams();
  const article = ACTUALITES.find((a) => a.id === Number(id));

  if (!article) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Article introuvable</h2>
          <Link to="/actualites" className="btn" style={{ marginTop: 20 }}>Retour aux actualités</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <Link to="/actualites" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '.9rem', marginBottom: 24 }}>
          <ArrowLeft size={16} /> Retour aux actualités
        </Link>
        <span className="badge badge-rouge">{article.categorie}</span>
        <h1 style={{ fontSize: '2rem', margin: '16px 0 8px' }}>{article.titre}</h1>
        <p style={{ color: 'var(--gris)', fontSize: '.88rem', marginBottom: 26 }}>
          {new Date(article.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
        <div style={{ height: 220, borderRadius: 'var(--rayon)', background: 'linear-gradient(120deg, var(--rouge-fonce), var(--rouge))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2rem', fontWeight: 700, marginBottom: 30 }}>
          {article.titre.split(' ').slice(0, 3).join(' ')}
        </div>
        <p style={{ color: 'var(--gris)', fontSize: '1.02rem', lineHeight: 1.8 }}>{article.contenu}</p>
      </div>
    </section>
  );
}
