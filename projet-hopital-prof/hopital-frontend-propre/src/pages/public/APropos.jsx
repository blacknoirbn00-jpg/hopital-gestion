import { Target, Eye, HeartHandshake, Award, Building2, Users } from 'lucide-react';
import { Card } from '../../components/ui';

export default function APropos() {
  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">L'établissement</span>
          <h1>À propos de nous</h1>
          <p>Découvrez l'histoire, les valeurs et l'équipe de Foyer Saint Camille.</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={{ marginBottom: 18 }}>Présentation</h2>
          <p style={{ color: 'var(--gris)', marginBottom: 14 }}>
            Foyer Saint Camille est un établissement hospitalier dont la mission est
            d'offrir des soins médicaux de qualité dans un environnement humain et
            respectueux. Notre équipe pluridisciplinaire accompagne les patients
            et leurs familles tout au long de leur parcours de santé.
          </p>
          <p style={{ color: 'var(--gris)' }}>
            Nous restons à votre disposition pour toute question sur nos services
            et nos conditions d'accueil.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Ce qui nous guide</span>
            <h2>Nos valeurs</h2>
          </div>
          <div className="grille grille-3">
            <Card>
              <div className="icone-chips"><HeartHandshake size={24} /></div>
              <h3>Humanité</h3>
              <p>Chaque patient est une personne unique, accueillie avec respect et attention.</p>
            </Card>
            <Card>
              <div className="icone-chips"><Award size={24} /></div>
              <h3>Excellence</h3>
              <p>Des soins fondés sur les connaissances scientifiques et les meilleures pratiques.</p>
            </Card>
            <Card>
              <div className="icone-chips"><Users size={24} /></div>
              <h3>Travail d'équipe</h3>
              <p>Une collaboration étroite entre médecins, infirmiers et personnel administratif.</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2-colonnes">
          <Card>
            <div className="icone-chips"><Target size={24} /></div>
            <h3>Notre mission</h3>
            <p>Assurer une prise en charge médicale accessible, sûre et personnalisée pour toutes les personnes qui se confient à nous.</p>
          </Card>
          <Card>
            <div className="icone-chips"><Eye size={24} /></div>
            <h3>Notre vision</h3>
            <p>Devenir une référence hospitalière reconnue pour la qualité des soins et l'engagement envers la communauté.</p>
          </Card>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">Nos locaux</span>
            <h2>Infrastructure</h2>
            <p>Des espaces pensés pour le confort et l'efficacité des soins.</p>
          </div>
          <div className="grille grille-3">
            {[
              { icone: <Building2 size={24} />, titre: 'Bloc opératoire', texte: 'Salles équipées pour les interventions chirurgicales.' },
              { icone: <Users size={24} />, titre: 'Unité d\'hospitalisation', texte: 'Chambres confortables avec suivi médical continu.' },
              { icone: <HeartHandshake size={24} />, titre: 'Service des urgences', texte: 'Prise en charge immédiate des situations critiques.' },
            ].map((f, i) => (
              <Card key={i}>
                <div className="icone-chips">{f.icone}</div>
                <h3>{f.titre}</h3>
                <p>{f.texte}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
