// Composants UI réutilisables — volontairement simples.

export function Button({ variante = '', className = '', children, ...props }) {
  const classes = `btn${variante ? ` btn-${variante}` : ''} ${className}`.trim();
  return <button className={classes} {...props}>{children}</button>;
}

export function Card({ children, className = '', style }) {
  return <div className={`card ${className}`.trim()} style={style}>{children}</div>;
}

export function Badge({ children, type = 'rouge' }) {
  return <span className={`badge badge-${type}`}>{children}</span>;
}

export function PageHeader({ titre, sousTitre, actions }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
      <div>
        <h2 style={{ fontSize: '1.5rem' }}>{titre}</h2>
        {sousTitre && <p style={{ color: 'var(--gris)', fontSize: '.92rem', marginTop: 4 }}>{sousTitre}</p>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{actions}</div>}
    </div>
  );
}

export function StatCard({ icone, valeur, label, couleur = 'var(--rouge)' }) {
  return (
    <div className="stat-card">
      <div className="stat-icone" style={{ background: couleur }}>{icone}</div>
      <div>
        <div className="stat-valeur">{valeur ?? '—'}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export function Spinner() {
  return <div className="spinner" />;
}

export function EmptyState({ icone, message = 'Aucune donnée disponible.' }) {
  return (
    <div className="etat-vide">
      {icone}
      <p>{message}</p>
    </div>
  );
}

export function Alert({ type = 'info', children }) {
  return <div className={`alert alert-${type}`}>{children}</div>;
}

export function Modal({ titre, onClose, children, grand = false }) {
  return (
    <div className="modal-fond" onClick={onClose}>
      <div className={`modal${grand ? ' modal-large' : ''}`} onClick={(e) => e.stopPropagation()}>
        <h3>
          {titre}
          <button className="fermer" onClick={onClose} aria-label="Fermer">×</button>
        </h3>
        {children}
      </div>
    </div>
  );
}

export function ConfirmModal({ titre, message, onConfirm, onCancel, enCours }) {
  return (
    <Modal titre={titre} onClose={onCancel}>
      <p style={{ marginBottom: 22 }}>{message}</p>
      <div className="form-actions">
        <Button variante="secondaire" onClick={onCancel} disabled={enCours}>Annuler</Button>
        <Button variante="danger" onClick={onConfirm} disabled={enCours}>
          {enCours ? 'Suppression…' : 'Supprimer'}
        </Button>
      </div>
    </Modal>
  );
}
