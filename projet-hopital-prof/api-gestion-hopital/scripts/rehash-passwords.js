// Rehache les mots de passe des comptes de test avec bcrypt.
// Usage : node scripts/rehash-passwords.js
// À exécuter après l'import de gestion_hopital.sql si la base contenait
// des mots de passe en clair (anciennes versions du script).
const bcrypt = require('bcrypt')
const db = require('../db')

const COMPTES = [
  { nomUtilisateur: 'admin', motPasse: 'admin123' },
  { nomUtilisateur: 'dr.pierre', motPasse: 'medecin123' },
  { nomUtilisateur: 'claire', motPasse: 'secretaire1' }
]

let restants = COMPTES.length
COMPTES.forEach(({ nomUtilisateur, motPasse }) => {
  const hash = bcrypt.hashSync(motPasse, 10)
  db.query(
    'UPDATE utilisateur SET motPasse = ? WHERE nomUtilisateur = ?',
    [hash, nomUtilisateur],
    (err, result) => {
      if (err) {
        console.error(`Erreur pour ${nomUtilisateur} :`, err.message)
      } else if (result.affectedRows === 0) {
        console.log(`${nomUtilisateur} : introuvable (ignoré)`)
      } else {
        console.log(`${nomUtilisateur} : mot de passe rehaché`)
      }
      if (--restants === 0) process.exit(0)
    }
  )
})
