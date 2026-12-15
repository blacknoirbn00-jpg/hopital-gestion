import { createContext, useContext, useState, useCallback } from 'react';
import { authService } from '../services';

const AuthContext = createContext(null);
const CLE_SESSION = 'fsc_session';

// La session ne contient que l'objet utilisateur renvoyé par le login
// (jamais le mot de passe, jamais de données médicales).
function chargerSession() {
  try {
    const brut = sessionStorage.getItem(CLE_SESSION);
    return brut ? JSON.parse(brut) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(chargerSession);

  const login = useCallback(async (nomUtilisateur, motPasse) => {
    const res = await authService.login(nomUtilisateur, motPasse);
    const user = res.utilisateur;
    sessionStorage.setItem(CLE_SESSION, JSON.stringify(user));
    setUtilisateur(user);
    return user;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(CLE_SESSION);
    setUtilisateur(null);
  }, []);

  return (
    <AuthContext.Provider value={{ utilisateur, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
