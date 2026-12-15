import {
  Stethoscope, Baby, HeartPulse, Activity, Scissors, FlaskConical,
  Scan, Siren, BedDouble, Users, Phone, Mail, MapPin, Clock, Cross,
} from 'lucide-react';

// Correspondance nom d'icône (data/contenu.js) -> composant lucide
const MAP = {
  Stethoscope, Baby, HeartPulse, Activity, Scissors, FlaskConical,
  Scan, Siren, BedDouble,
};

export function IconeService({ nom, size = 26 }) {
  const Icone = MAP[nom] || Stethoscope;
  return <Icone size={size} />;
}

export { Users, Phone, Mail, MapPin, Clock, Cross };
