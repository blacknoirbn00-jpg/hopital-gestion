// Couche services : une fonction par ressource, appelle api.js.
// Les noms de champs respectent exactement l'API.

import { api } from './api';

/* ---------- Utilisateurs / Auth ---------- */
export const authService = {
  login: (nomUtilisateur, motPasse) =>
    api.post('/utilisateurs/login', { nomUtilisateur, motPasse }),
};

export const utilisateursService = {
  lister: (role) => api.get(`/utilisateurs${role ? `?role=${encodeURIComponent(role)}` : ''}`),
  parId: (id) => api.get(`/utilisateurs/${id}`),
  creer: (data) => api.post('/utilisateurs', data),
  maj: (id, data) => api.put(`/utilisateurs/${id}`, data),
  supprimer: (id) => api.del(`/utilisateurs/${id}`),
};

/* ---------- Patients ---------- */
export const patientsService = {
  lister: (sexe) => api.get(`/patients${sexe ? `?Sexe=${encodeURIComponent(sexe)}` : ''}`),
  parId: (id) => api.get(`/patients/${id}`),
  creer: (data) => api.post('/patients', data),
  maj: (id, data) => api.put(`/patients/${id}`, data),
  supprimer: (id) => api.del(`/patients/${id}`),
};

/* ---------- Consultations ---------- */
export const consultationsService = {
  lister: (filtres = {}) => {
    const params = new URLSearchParams();
    if (filtres.Id_Patient) params.set('Id_Patient', filtres.Id_Patient);
    if (filtres.Date_Consultation) params.set('Date_Consultation', filtres.Date_Consultation);
    const qs = params.toString();
    return api.get(`/consultations${qs ? `?${qs}` : ''}`);
  },
  parId: (id) => api.get(`/consultations/${id}`),
  creer: (data) => api.post('/consultations', data),
  maj: (id, data) => api.put(`/consultations/${id}`, data),
  supprimer: (id) => api.del(`/consultations/${id}`),
};

/* ---------- Prescriptions ---------- */
export const prescriptionsService = {
  lister: (noConsultation) =>
    api.get(`/prescriptions${noConsultation ? `?no_consultation=${noConsultation}` : ''}`),
  creer: (data) => api.post('/prescriptions', data),   // { no_consultation, prescription }
  maj: (data) => api.put('/prescriptions', data),      // { no_consultation, ancienne_prescription?, prescription }
  supprimer: (data) => api.del('/prescriptions', data), // { no_consultation, prescription? }
};
