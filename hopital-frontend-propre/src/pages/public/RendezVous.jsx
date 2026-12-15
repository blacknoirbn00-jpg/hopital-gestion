import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MEDECINS, SERVICES } from '../../data/contenu';
import { Alert } from '../../components/ui';

const CHAMPS_VIDES = {
  nom: '', prenom: '', telephone: '', email: '',
  service: '', medecin: '', date: '', heure: '', motif: '',
};

export default function RendezVous() {
  const [form, setForm] = useState(CHAMPS_VIDES);
  const [erreurs, setErreurs] = useState({});
  const [confirme, setConfirme] = useState(false);

  const set = (champ) => (e) => setForm({ ...form, [champ]: e.target.value });

  function valider() {
    const e = {};
    if (!form.nom.trim()) e.nom = 'Le nom est requis';
    if (!form.prenom.trim()) e.prenom = 'Le prénom est requis';
    if (!form.telephone.trim()) e.telephone = 'Le téléphone est requis';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Adresse e-mail invalide';
    if (!form.date) e.date = 'La date est requise';
    if (!form.motif.trim()) e.motif = 'Le motif est requis';
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  function soumettre(ev) {
    ev.preventDefault();
    if (valider()) {
      setConfirme(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  if (confirme) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 640, textAlign: 'center' }}>
          <CheckCircle2 size={64} style={{ color: 'var(--vert)', margin: '0 auto 20px' }} />
          <h2 style={{ marginBottom: 14 }}>Demande envoyée !</h2>
          <Alert type="succes">
            Votre demande a bien été enregistrée. Notre secrétariat vous contactera
            pour confirmer votre rendez-vous.
          </Alert>
          <p style={{ color: 'var(--gris)', margin: '18px 0 28px' }}>
            Notre équipe vous contactera au {form.telephone} pour confirmer votre rendez-vous.
          </p>
          <button className="btn" onClick={() => { setConfirme(false); setForm(CHAMPS_VIDES); }}>
            Faire une autre demande
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">Rendez-vous</span>
          <h1>Prendre rendez-vous</h1>
          <p>Remplissez le formulaire ci-dessous, notre secrétariat vous recontactera.</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <form onSubmit={soumettre}>
            <div className="grid-2-colonnes">
              <div className="form-groupe">
                <label>Nom <span className="obligatoire">*</span></label>
                <input className="input" value={form.nom} onChange={set('nom')} />
                {erreurs.nom && <p className="erreur-champ">{erreurs.nom}</p>}
              </div>
              <div className="form-groupe">
                <label>Prénom <span className="obligatoire">*</span></label>
                <input className="input" value={form.prenom} onChange={set('prenom')} />
                {erreurs.prenom && <p className="erreur-champ">{erreurs.prenom}</p>}
              </div>
            </div>

            <div className="grid-2-colonnes">
              <div className="form-groupe">
                <label>Téléphone <span className="obligatoire">*</span></label>
                <input className="input" value={form.telephone} onChange={set('telephone')} placeholder="+509 …" />
                {erreurs.telephone && <p className="erreur-champ">{erreurs.telephone}</p>}
              </div>
              <div className="form-groupe">
                <label>Adresse e-mail</label>
                <input className="input" type="email" value={form.email} onChange={set('email')} />
                {erreurs.email && <p className="erreur-champ">{erreurs.email}</p>}
              </div>
            </div>

            <div className="grid-2-colonnes">
              <div className="form-groupe">
                <label>Service souhaité</label>
                <select className="input" value={form.service} onChange={set('service')}>
                  <option value="">— Choisir —</option>
                  {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.nom}</option>)}
                </select>
              </div>
              <div className="form-groupe">
                <label>Médecin souhaité</label>
                <select className="input" value={form.medecin} onChange={set('medecin')}>
                  <option value="">— Premier disponible —</option>
                  {MEDECINS.map((m) => <option key={m.nom} value={m.nom}>{m.nom} — {m.specialite}</option>)}
                </select>
              </div>
            </div>

            <div className="grid-2-colonnes">
              <div className="form-groupe">
                <label>Date <span className="obligatoire">*</span></label>
                <input className="input" type="date" value={form.date} onChange={set('date')} />
                {erreurs.date && <p className="erreur-champ">{erreurs.date}</p>}
              </div>
              <div className="form-groupe">
                <label>Heure</label>
                <input className="input" type="time" value={form.heure} onChange={set('heure')} />
              </div>
            </div>

            <div className="form-groupe">
              <label>Motif de la demande <span className="obligatoire">*</span></label>
              <textarea className="input" value={form.motif} onChange={set('motif')} placeholder="Décrivez brièvement votre besoin…" />
              {erreurs.motif && <p className="erreur-champ">{erreurs.motif}</p>}
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }}>
              Envoyer la demande
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
