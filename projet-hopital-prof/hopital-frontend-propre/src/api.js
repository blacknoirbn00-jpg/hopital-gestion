// Client HTTP centralisé — toutes les requêtes vers l'API passent par ici.
// L'URL de base est configurable via VITE_API_BASE_URL (.env)

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(method, path, body) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('API indisponible. Vérifiez que le serveur est démarré (npm start).', 0);
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // réponse non-JSON : on garde data = null
  }

  if (!res.ok) {
    const message =
      (data && (data.error || data.message)) ||
      `Erreur serveur (${res.status})`;
    throw new ApiError(message, res.status);
  }

  return data;
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  del: (path, body) => request('DELETE', path, body),
};

export default api;
