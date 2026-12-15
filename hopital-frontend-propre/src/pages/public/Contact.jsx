import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Siren, Send, CheckCircle2 } from 'lucide-react';
import { CONFIG } from '../../data/contenu';
import { Card } from '../../components/ui';

export default function Contact() {
  const [envoye, setEnvoye] = useState(false);
  const [form, setForm] = useState({ nom: '', email: '', sujet: '', message: '' });

  function soumettre(e) {
    e.preventDefault();
    setEnvoye(true);
  }

  return (
    <>
      <div className="page-titre">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Contact</h1>
          <p>Nous sommes à votre écoute.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grille grille-2" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ marginBottom: 20 }}>Nos coordonnées</h2>
              <div className="grille" style={{ gap: 16 }}>
                <Card>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div className="stat-icone" style={{ background: 'var(--rouge)', width: 44, height: 44 }}><Phone size={20} /></div>
                    <div><strong>Téléphone</strong><br /><span style={{ color: 'var(--gris)', fontSize: '.9rem' }}>{CONFIG.telephone}</span></div>
                  </div>
                </Card>
                <Card>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div className="stat-icone" style={{ background: 'var(--rouge)', width: 44, height: 44 }}><Mail size={20} /></div>
                    <div><strong>E-mail</strong><br /><span style={{ color: 'var(--gris)', fontSize: '.9rem' }}>{CONFIG.email}</span></div>
                  </div>
                </Card>
                <Card>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div className="stat-icone" style={{ background: 'var(--rouge)', width: 44, height: 44 }}><MapPin size={20} /></div>
                    <div><strong>Adresse</strong><br /><span style={{ color: 'var(--gris)', fontSize: '.9rem' }}>{CONFIG.adresse}</span></div>
                  </div>
                </Card>
                <Card>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div className="stat-icone" style={{ background: 'var(--rouge)', width: 44, height: 44 }}><Clock size={20} /></div>
                    <div><strong>Horaires</strong><br /><span style={{ color: 'var(--gris)', fontSize: '.9rem' }}>{CONFIG.horaires}</span></div>
                  </div>
                </Card>
              </div>

              <Card style={{ marginTop: 20, borderColor: '#f3c9d1', background: 'var(--rouge-clair)' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <Siren size={28} style={{ color: 'var(--rouge)' }} />
                  <div>
                    <strong style={{ color: 'var(--rouge-fonce)' }}>Urgence ?</strong><br />
                    <span style={{ fontSize: '.9rem' }}>Appelez le <strong>{CONFIG.urgences}</strong> — service ouvert 24h/24.</span>
                  </div>
                </div>
              </Card>
            </div>

            <Card>
              <h3 style={{ marginBottom: 18 }}>Envoyez-nous un message</h3>
              {envoye ? (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <CheckCircle2 size={52} style={{ color: 'var(--vert)', margin: '0 auto 14px' }} />
                  <p>Merci pour votre message !</p>
                  <button className="btn btn-secondaire" style={{ marginTop: 16 }} onClick={() => { setEnvoye(false); setForm({ nom: '', email: '', sujet: '', message: '' }); }}>
                    Nouveau message
                  </button>
                </div>
              ) : (
                <form onSubmit={soumettre}>
                  <div className="form-groupe">
                    <label>Nom complet</label>
                    <input className="input" required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
                  </div>
                  <div className="form-groupe">
                    <label>Adresse e-mail</label>
                    <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-groupe">
                    <label>Sujet</label>
                    <input className="input" value={form.sujet} onChange={(e) => setForm({ ...form, sujet: e.target.value })} />
                  </div>
                  <div className="form-groupe">
                    <label>Message</label>
                    <textarea className="input" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" className="btn" style={{ width: '100%' }}>
                    <Send size={16} /> Envoyer
                  </button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
