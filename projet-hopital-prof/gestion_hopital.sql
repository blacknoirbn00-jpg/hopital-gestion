-- ============================================================
-- Base de données : gestion_hopital
-- Projet : Foyer Saint Camille — API de gestion hospitalière
-- ============================================================

CREATE DATABASE IF NOT EXISTS gestion_hopital
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gestion_hopital;

-- ------------------------------------------------------------
-- Table : utilisateur
-- Rôles : Administrateur, Medecin, Secretaire
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS utilisateur (
  Id_Utilisateur INT AUTO_INCREMENT PRIMARY KEY,
  nomUtilisateur  VARCHAR(100) NOT NULL,
  motPasse        VARCHAR(255) NOT NULL,
  role            VARCHAR(50)  NOT NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table : patient
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS patient (
  Id_Patient        INT AUTO_INCREMENT PRIMARY KEY,
  Nom               VARCHAR(100) NOT NULL,
  Prenom            VARCHAR(100) NOT NULL,
  Sexe              VARCHAR(20)  NOT NULL,
  Tel               VARCHAR(30),
  Adresse           VARCHAR(255),
  Email             VARCHAR(150),
  Date_enregistrement DATE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table : consultation
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS consultation (
  no_Consultation      INT AUTO_INCREMENT PRIMARY KEY,
  Id_Patient           INT NOT NULL,
  Nom_Prenom_medecin   VARCHAR(150),
  Telephone            VARCHAR(30),
  Poids                DECIMAL(6,2),
  Taille_cm            DECIMAL(6,2),
  Diagnostique         TEXT,
  Date_Consultation    DATE,
  CONSTRAINT fk_consultation_patient
    FOREIGN KEY (Id_Patient) REFERENCES patient (Id_Patient)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table : prescription
-- Liée à une consultation via no_consultation.
-- L'API identifie une prescription par le couple
-- (no_consultation, prescription) — Id_Prescription est
-- une clé technique pour MySQL (TEXT ne peut pas être PK).
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS prescription (
  Id_Prescription INT AUTO_INCREMENT PRIMARY KEY,
  no_consultation INT NOT NULL,
  prescription    TEXT NOT NULL,
  CONSTRAINT fk_prescription_consultation
    FOREIGN KEY (no_consultation) REFERENCES consultation (no_Consultation)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- DONNÉES DE TEST (démo)
-- ============================================================

-- Les mots de passe sont stockés hachés (bcrypt) : admin/admin123, dr.pierre/medecin123, claire/secretaire1
INSERT INTO utilisateur (nomUtilisateur, motPasse, role) VALUES
  ('admin',     '$2b$10$VksE7wiQQ4.WAdPBYvcngehwuW0jT.76gsSTUZkP367StbSwYLrYW',    'Administrateur'),
  ('dr.pierre', '$2b$10$s4fZW8XfE3QypQX6F7btVe/6o/B4o/e48rK7rrwDWOtrV7aRty6hG',    'Medecin'),
  ('claire',    '$2b$10$f1iPsdjfoOXVj6SJtezAAuO4lxNOYSBlm8p9GBJGVObOwDuPkiweG',   'Secretaire');

INSERT INTO patient (Nom, Prenom, Sexe, Tel, Adresse, Email, Date_enregistrement) VALUES
  ('Jean',    'Marc',    'Masculin',   '+509 3712-3456', 'Delmas 33, Port-au-Prince',  'marc.jean@exemple.com',    '2026-12-01'),
  ('Marie',   'Lise',    'Feminin',    '+509 3401-2233', 'Pétion-Ville, Port-au-Prince','marie.lise@exemple.com',   '2026-12-02'),
  ('Pierre',  'Josue',   'Masculin',   '+509 3810-9988', 'Tabarre, Port-au-Prince',    'pierre.josue@exemple.com', '2026-12-03'),
  ('Sophie',  'Anaise',  'Feminin',    '+509 3522-4411', 'Cite Soleil, Port-au-Prince','sophie.anaise@exemple.com','2026-12-05'),
  ('Ruth',    'Emmanuela','Feminin',   '+509 3700-5566', 'Croix-des-Bouquets',         'ruth.emmanuela@exemple.com','2026-12-06'),
  ('Jude',    'Samuel',  'Masculin',   '+509 3900-1122', 'Carrefour, Port-au-Prince',  'jude.samuel@exemple.com',  '2026-12-07'),
  ('Nadège',  'Roody',   'Feminin',    '+509 3644-7788', 'Delmas 75, Port-au-Prince',  'nadege.roody@exemple.com', '2026-12-08'),
  ('Wilson',  'Oswald',  'Masculin',   '+509 3123-4455', 'Portail Léogâne, Ouest',     'wilson.oswald@exemple.com','2026-12-09');

INSERT INTO consultation (Id_Patient, Nom_Prenom_medecin, Telephone, Poids, Taille_cm, Diagnostique, Date_Consultation) VALUES
  (1, 'Dr. Claire Pierre', '+509 3845-6789', 72.50, 175.00, 'Hypertension légère',        '2026-12-08'),
  (2, 'Dr. Paul Baptiste',  '+509 3845-1111', 58.00, 162.00, 'Anémie ferriprive',           '2026-12-09'),
  (3, 'Dr. Claire Pierre', '+509 3845-6789', 81.20, 178.00, 'Diabète type 2 contrôlé',     '2026-12-10'),
  (4, 'Dr. Paul Baptiste',  '+509 3845-1111', 65.00, 170.00, 'Grippe saisonnière',          '2026-12-11'),
  (5, 'Dr. Claire Pierre', '+509 3845-6789', 55.30, 160.00, 'Grossesse — suivi prénatal',  '2026-12-12');

INSERT INTO prescription (no_consultation, prescription) VALUES
  (1, 'Amlodipine 5mg : 1 comprimé le matin pendant 30 jours'),
  (1, 'Paracétamol 500mg : 1 comprimé si douleur, maximum 3 fois par jour'),
  (2, 'Fer sulfate 200mg : 1 comprimé 2 fois par jour pendant 3 mois'),
  (3, 'Metformine 850mg : 1 comprimé après chaque repas pendant 90 jours'),
  (3, 'Glibenclamide 5mg : 1 comprimé le matin pendant 60 jours'),
  (4, 'Paracétamol 1000mg : 1 comprimé toutes les 8 heures pendant 5 jours'),
  (4, 'Sirop antitussif : 1 cuillère à soupe 3 fois par jour pendant 7 jours'),
  (5, 'Acide folique 0.4mg : 1 comprimé par jour pendant toute la grossesse');
