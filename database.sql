-- Création de la base de données
CREATE DATABASE BENIN_LODGE;
GO

USE BENIN_LODGE;
GO

-- Table des hôtels
CREATE TABLE hotels (
    id_hotel INT IDENTITY(1,1) PRIMARY KEY,
    nom_hotel NVARCHAR(255) NOT NULL,
    ville NVARCHAR(100) NOT NULL,
    adresse NVARCHAR(255) NOT NULL,
    telephone NVARCHAR(20),
    email NVARCHAR(100),
    etoiles INT CHECK (etoiles BETWEEN 1 AND 5)
);

-- Table des types de chambres
CREATE TABLE types_chambres (
    id_type INT IDENTITY(1,1) PRIMARY KEY,
    nom_type NVARCHAR(100) NOT NULL,
    description NVARCHAR(500),
    tarif_nuit DECIMAL(10,2) NOT NULL,
    capacite_personnes INT NOT NULL
);

-- Table des réservations
CREATE TABLE reservations (
    id_reservation INT IDENTITY(1,1) PRIMARY KEY,
    nom_client NVARCHAR(100) NOT NULL,
    telephone_client NVARCHAR(20),
    email_client NVARCHAR(100),
    id_hotel INT FOREIGN KEY REFERENCES hotels(id_hotel),
    id_type INT FOREIGN KEY REFERENCES types_chambres(id_type),
    date_arrivee DATE NOT NULL,
    date_depart DATE NOT NULL,
    nombre_nuits INT,
    montant_total DECIMAL(10,2),
    statut NVARCHAR(20) DEFAULT 'en attente' CHECK (statut IN ('confirmée', 'en attente', 'annulée')),
    date_creation DATETIME DEFAULT GETDATE()
);

-- Insertion des données de test
-- Hôtels
INSERT INTO hotels (nom_hotel, ville, adresse, telephone, email, etoiles) VALUES
('Golden Tulip Le Diplomate', 'Cotonou', 'Rue de la Marina, Cotonou', '+229 21 30 00 00', 'contact@goldentulip.com', 4),
('Azalaï Hôtel de la Plage', 'Grand-Popo', 'Bord de mer, Grand-Popo', '+229 22 66 00 00', 'contact@azalai.com', 3),
('Auberge de Grand-Popo', 'Grand-Popo', 'Centre ville, Grand-Popo', '+229 22 66 10 00', 'contact@auberge.com', 2);

-- Types de chambres
INSERT INTO types_chambres (nom_type, description, tarif_nuit, capacite_personnes) VALUES
('Chambre Standard', 'Chambre simple avec lit double', 25000.00, 2),
('Chambre Supérieure', 'Chambre avec balcon et vue', 35000.00, 2),
('Suite Junior', 'Suite avec salon et chambre', 55000.00, 3),
('Suite Présidentielle', 'Suite luxueuse avec jacuzzi', 85000.00, 4);

-- Réservations
INSERT INTO reservations (nom_client, telephone_client, email_client, id_hotel, id_type, date_arrivee, date_depart, nombre_nuits, montant_total, statut) VALUES
('Jean Dupont', '+229 90 12 34 56', 'jean.dupont@email.com', 1, 2, '2024-01-15', '2024-01-18', 3, 105000.00, 'confirmée'),
('Marie Coulibaly', '+229 91 23 45 67', 'marie.c@email.com', 2, 3, '2024-01-20', '2024-01-22', 2, 110000.00, 'en attente'),
('Ahmed Boko', '+229 92 34 56 78', 'ahmed.b@email.com', 1, 1, '2024-01-25', '2024-01-27', 2, 50000.00, 'annulée'),
('Fatima Traoré', '+229 93 45 67 89', 'fatima.t@email.com', 3, 4, '2024-02-01', '2024-02-05', 4, 340000.00, 'confirmée'),
('Koffi Adjovi', '+229 94 56 78 90', 'koffi.a@email.com', 2, 1, '2024-02-10', '2024-02-12', 2, 50000.00, 'en attente');