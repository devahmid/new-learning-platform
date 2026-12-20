-- Inscriptions DARSI (nouveaux + renouvellements)
CREATE TABLE IF NOT EXISTS darsi_inscriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mode ENUM('new', 'renewal') NOT NULL DEFAULT 'new',
    type ENUM('enfant', 'adulte') NOT NULL,
    parentUserId INT NULL,
    childUserId INT NULL,
    prenom VARCHAR(100) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    telephone VARCHAR(30),
    dateNaissance DATE NULL,
    prenomParent VARCHAR(100) NULL,
    ville VARCHAR(150) NULL,
    matiere VARCHAR(50) NULL,
    classeId INT NULL,
    scheduleId INT NULL,
    niveauNom VARCHAR(150) NULL,
    remarque TEXT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parentUserId) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (childUserId) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (classeId) REFERENCES classes(id) ON DELETE SET NULL,
    FOREIGN KEY (scheduleId) REFERENCES schedules(id) ON DELETE SET NULL
);

CREATE INDEX idx_darsi_inscriptions_email ON darsi_inscriptions(email);
CREATE INDEX idx_darsi_inscriptions_status ON darsi_inscriptions(status);
