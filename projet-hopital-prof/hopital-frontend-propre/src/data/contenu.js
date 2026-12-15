// ============================================================
// Contenu du site public — modifiable en un seul endroit.
// ============================================================

export const CONFIG = {
  nom: 'Foyer Saint Camille',
  slogan: 'Au service de votre santé, avec humanité et excellence',
  telephone: '+509 0000-0000', // à confirmer par l'établissement
  email: 'contact@foyersaintcamille.ht', // à confirmer
  adresse: 'Port-au-Prince, Haïti', // à confirmer
  urgences: '116',
  horaires: 'Lun – Sam : 07:00 – 19:00 · Dim : 08:00 – 14:00',
};

export const SERVICES = [
  { id: 'medecine-generale', nom: 'Médecine générale', icone: 'Stethoscope',
    description: 'Consultations de premier recours, suivi médical et orientation vers les spécialistes.',
    details: 'Le service de médecine générale assure les consultations de base, le suivi des maladies chroniques et l\'orientation des patients vers les services spécialisés.' },
  { id: 'pediatrie', nom: 'Pédiatrie', icone: 'Baby',
    description: 'Suivi médical des enfants, vaccinations et soins pédiatriques.',
    details: 'La pédiatrie accompagne la santé des enfants de la naissance à l\'adolescence : suivi de croissance, vaccinations, urgences pédiatriques.' },
  { id: 'gynecologie', nom: 'Gynécologie', icone: 'HeartPulse',
    description: 'Santé des femmes, maternité et suivi prénatal.',
    details: 'Consultations gynécologiques, suivi de grossesse, accouchements et soins postnataux dans un environnement sécurisé.' },
  { id: 'cardiologie', nom: 'Cardiologie', icone: 'Activity',
    description: 'Diagnostic et traitement des maladies du cœur et des vaisseaux.',
    details: 'Électrocardiogrammes, dépistage et prise en charge des pathologies cardiovasculaires avec un suivi personnalisé.' },
  { id: 'chirurgie', nom: 'Chirurgie', icone: 'Scissors',
    description: 'Interventions chirurgicales programmées et urgentes.',
    details: 'Bloc opératoire, chirurgie générale et spécialisée, avec une équipe chirurgicale dédiée et des protocoles de sécurité stricts.' },
  { id: 'laboratoire', nom: 'Laboratoire', icone: 'FlaskConical',
    description: 'Analyses biologiques, bilans sanguins et diagnostics de laboratoire.',
    details: 'Bilans biologiques complets, analyses d\'urgence et résultats transmis rapidement aux médecins prescripteurs.' },
  { id: 'radiologie', nom: 'Radiologie', icone: 'Scan',
    description: 'Imagerie médicale : radiographies, échographies et scanners.',
    details: 'Radiographies, échographies et examens d\'imagerie réalisés par des manipulateurs qualifiés, interprétés par des radiologues.' },
  { id: 'urgences', nom: 'Urgences', icone: 'Siren',
    description: 'Prise en charge immédiate des urgences vitales et médicales 24h/24.',
    details: 'Service d\'urgences avec tri médical, réanimation et surveillance continue pour les situations critiques.' },
  { id: 'maternite', nom: 'Maternité', icone: 'Baby',
    description: 'Accouchements, suites de couches et néonatologie.',
    details: 'Salle de naissance, maternité et soins néonataux pour accompagner les mamans et leurs bébés en toute sécurité.' },
  { id: 'hospitalisation', nom: 'Hospitalisation', icone: 'BedDouble',
    description: 'Chambres et suites pour les patients nécessitant un séjour prolongé.',
    details: 'Unité d\'hospitalisation avec chambres confortables, nursing 24h/24 et suivi médical quotidien.' },
];

export const DEPARTEMENTS = [
  { nom: 'Médecine interne', description: 'Pathologies internes de l\'adulte.', responsable: 'Dr. Exemple (à confirmer)', services: ['Médecine générale', 'Cardiologie'] },
  { nom: 'Chirurgie', description: 'Bloc opératoire et chirurgie générale.', responsable: 'Dr. Exemple (à confirmer)', services: ['Chirurgie', 'Urgences'] },
  { nom: 'Maternité', description: 'Obstétrique, néonatologie et suites de couches.', responsable: 'Dr. Exemple (à confirmer)', services: ['Gynécologie', 'Pédiatrie'] },
  { nom: 'Pédiatrie', description: 'Santé de l\'enfant et de l\'adolescent.', responsable: 'Dr. Exemple (à confirmer)', services: ['Pédiatrie'] },
  { nom: 'Urgences & Réanimation', description: 'Prise en charge des urgences vitales.', responsable: 'Dr. Exemple (à confirmer)', services: ['Urgences'] },
  { nom: 'Laboratoire & Imagerie', description: 'Analyses et diagnostics par imagerie.', responsable: 'Dr. Exemple (à confirmer)', services: ['Laboratoire', 'Radiologie'] },
];

// Profils des médecins
export const MEDECINS = [
  { nom: 'Dr. Claire Pierre', specialite: 'Médecine générale', departement: 'Médecine interne', bio: 'Médecin généraliste avec 12 ans d\'expérience en médecine de ville et hospitalière.' },
  { nom: 'Dr. Paul Baptiste', specialite: 'Pédiatrie', departement: 'Pédiatrie', bio: 'Pédiatre spécialisé dans le suivi de l\'enfant et les urgences pédiatriques.' },
  { nom: 'Dr. Anaïs Joseph', specialite: 'Gynécologie', departement: 'Maternité', bio: 'Gynécologue-obstétricienne, experte en suivi prénatal et accouchement.' },
  { nom: 'Dr. Marc Dieudonné', specialite: 'Cardiologie', departement: 'Médecine interne', bio: 'Cardiologue, spécialisé en diagnostic et prise en charge des maladies cardiovasculaires.' },
  { nom: 'Dr. Sofia Lambert', specialite: 'Chirurgie', departement: 'Chirurgie', bio: 'Chirurgien généraliste, interventions programmées et urgences chirurgicales.' },
  { nom: 'Dr. Jean-Robert Noel', specialite: 'Radiologie', departement: 'Laboratoire & Imagerie', bio: 'Radiologue, interprétation des examens d\'imagerie médicale.' },
];

export const ACTUALITES = [
  { id: 1, categorie: 'Établissement', titre: 'Foyer Saint Camille ouvre son nouveau service de cardiologie', resume: 'Une unité dédiée aux maladies du cœur vient renforcer l\'offre de soins de l\'établissement.', date: '2026-12-10', contenu: 'Le service de cardiologie de Foyer Saint Camille ouvre ses portes avec une équipe de spécialistes et un plateau technique moderne. Les consultations sont sur rendez-vous.' },
  { id: 2, categorie: 'Santé', titre: 'Campagne de vaccination : les inscriptions sont ouvertes', resume: 'La campagne de vaccination d\'hiver est lancée pour tous les patients.', date: '2026-12-05', contenu: 'La campagne de vaccination est ouverte à tous. Les patients sont invités à se présenter au service d\'accueil munis de leur pièce d\'identité.' },
  { id: 3, categorie: 'Vie de l\'établissement', titre: 'Nouveau partenariat avec les laboratoires partenaires', resume: 'Foyer Saint Camille renforce son plateau technique de laboratoire.', date: '2026-11-28', contenu: 'Un nouveau partenariat permet d\'élargir la gamme d\'analyses disponibles au laboratoire de l\'établissement.' },
  { id: 4, categorie: 'Événement', titre: 'Journée portes ouvertes de la maternité', resume: 'Venez découvrir les locaux et rencontrer l\'équipe soignante.', date: '2026-11-15', contenu: 'La maternité organise une journée portes ouvertes pour présenter ses locaux et répondre aux questions des futurs parents.' },
  { id: 5, categorie: 'Santé', titre: 'Conseils : bien préparer sa consultation', resume: 'Quelques recommandations pour tirer le meilleur parti de votre visite.', date: '2026-11-02', contenu: 'Pour une consultation efficace, munissez-vous de vos ordonnances, de vos résultats d\'analyses et de la liste de vos traitements en cours.' },
  { id: 6, categorie: 'Établissement', titre: 'Rénovation des urgences terminée', resume: 'Les urgences disposent désormais d\'une salle d\'attente rénovée.', date: '2026-10-20', contenu: 'Après plusieurs semaines de travaux, le service des urgences a rouvert avec des espaces plus confortables pour les patients et leurs proches.' },
];
