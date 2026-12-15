# Foyer Saint Camille — Gestion hospitalière

Groupe : 
            Nom et Prenom: Francois Jocelyn, Claude Jean Berthelot, Merveus Nashmy,Denis Bryan,Petit-vil Hansley,Valcourt Ritchedson

Projet ReactJS : site institutionnel public + espace privé de gestion
hospitalière connecté à l'API REST (`api-gestion-hopital`) et à la base
MySQL (`gestion_hopital.sql`).

## Contenu

| Élément | Description |
|---|---|
| `hopital-frontend-propre/` | Application React (Vite + JSX + CSS + React Router) |
| `api-gestion-hopital/` | API backend (Node.js + Express + MySQL) |
| `gestion_hopital.sql` | Script de création de la base + données de test |
| `Guide_Utilisation_API_Gestion_Hopital.docx` | Documentation de l'API |



### 1. Base de données

Avec **phpMyAdmin** (XAMPP → `http://localhost/phpmyadmin`) ou tout client
MySQL, exécutez d'abord ce SQL pour créer la base et l'utilisateur
(utilisé par défaut dans `api-gestion-hopital/db.js`) :

```sql
CREATE DATABASE gestion_hopital CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'hopital'@'localhost' IDENTIFIED BY 'hopital123';
GRANT ALL PRIVILEGES ON gestion_hopital.* TO 'hopital'@'localhost';
FLUSH PRIVILEGES;
```

Puis importez le fichier `gestion_hopital.sql` :

- phpMyAdmin : sélectionnez la base `gestion_hopital` → onglet **Importer**
  → choisissez le fichier → **Exécuter**
- Ou en invite de commande (cmd) :

```bat
mysql -u hopital -p gestion_hopital < gestion_hopital.sql
```

### 2. API backend (port 3000)

```bat
cd api-gestion-hopital
npm install
npm start
```

> Les `node_modules` sont inclus dans le projet, mais ils ont été installés
> sous Linux : si `npm start` échoue (notamment sur `bcrypt`), relancez
> `npm install` dans ce dossier pour reconstruire les dépendances
> natives sous Windows, puis `npm start` à nouveau.

### 3. Frontend (port 5173)

```bat
cd hopital-frontend-propre
npm install
npm run dev
```

Ouvrez http://localhost:5173 — le site public s'affiche ; cliquez sur
« Espace personnel » pour accéder à la connexion.

## Comptes de connexion

| Utilisateur | Mot de passe | Rôle | Modules accessibles |
|---|---|---|---|
| `admin` | `admin123` | Administrateur | Tout + gestion des utilisateurs |
| `dr.pierre` | `medecin123` | Médecin | Patients, Consultations, Prescriptions |
| `claire` | `secretaire1` | Secrétaire | Patients, Consultations |

> Le menu et les routes sont filtrés par rôle : un Secrétaire ne voit pas
> Prescriptions et ne peut pas y accéder même par URL directe.
> La page **Utilisateurs** est en lecture seule pour les rôles
> Médecin et Secrétaire ; seul le compte Administrateur peut
> créer, modifier ou supprimer des comptes.

## Limites connues

- Les mots de passe sont hachés avec **bcrypt** côté API (les seeds du SQL
  contiennent déjà les hashes — les comptes ci-dessus fonctionnent dès
  l'import).
- Les routes de l'API ne sont **pas protégées par token** (pas de JWT) :
  le contrôle des rôles est fait côté frontend. À renforcer avant toute
  utilisation en production.
- Les formulaires publics (Rendez-vous, Contact) affichent une confirmation
  sans persistance : l'API ne fournit pas ces endpoints.

## Configuration

- `hopital-frontend-propre/.env` : `VITE_API_BASE_URL`
  (défaut `http://localhost:3000/api`)
- `api-gestion-hopital/db.js` : identifiants MySQL
  (`hopital` / `hopital123` par défaut, surchargeables via les variables
  `MYSQL_HOST`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`)

## Commandes utiles

```bat
npm run dev      rem serveur de développement (frontend)
npm run build    rem build de production
npm run lint     rem vérification oxlint
npm start        rem démarrage de l'API (dans api-gestion-hopital/)
```
