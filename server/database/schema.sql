CREATE TABLE contact (
  id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT NOT NULL,
  firstname VARCHAR(50) NOT NULL,
  lastname VARCHAR(50) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone_number VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE project (
  id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT NOT NULL,
  property_type ENUM('Appartement', 'Maison', 'Autre'),
  status ENUM('Locataire', 'Propriétaire'),
  location TEXT,
  inhabitants INT,
  room VARCHAR(100),
  surface INT,
  constraints JSON,
  modifications JSON,
  likes TEXT,
  dislikes TEXT,
  ambiance VARCHAR(150),
  keep_furniture TEXT,
  additional_info TEXT,
  budget TEXT,
  social_media_permission BOOLEAN,
  rgpd_consent BOOLEAN NOT NULL,
  contact_id INT UNSIGNED NOT NULL,
  FOREIGN KEY (contact_id)
    REFERENCES contact(id)
    ON DELETE CASCADE
);

CREATE TABLE document (
  id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  original_name VARCHAR(255),
  mime_type VARCHAR(100),
  file_size INT UNSIGNED,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  project_id INT UNSIGNED NOT NULL,
  FOREIGN KEY (project_id)
    REFERENCES project(id)
    ON DELETE CASCADE
);