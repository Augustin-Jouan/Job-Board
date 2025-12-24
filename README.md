# Job Board

## Description

Ce projet est une plateforme de recrutement en ligne connectant des candidats à la recherche d'emploi et des recruteurs proposant des offres. L'application permet la gestion complète du processus de recrutement, de la publication des annonces à la gestion des candidatures, avec une administration dédiée pour superviser la plateforme.

Le projet a été développé dans le cadre du module T-WEB-501 à Epitech.

## Fonctionnalités

### Pour les Candidats
* **Inscription et Connexion** : Création de compte sécurisée.
* **Consultation des offres** : Accès à la liste des offres d'emploi disponibles.
* **Candidature** : Possibilité de postuler aux offres directement via la plateforme.
* **Tableau de bord** : Suivi des candidatures envoyées et de leur statut.

### Pour les Recruteurs
* **Gestion des offres** : Création, modification et suppression d'annonces d'emploi.
* **Gestion des candidatures** : Réception et traitement des candidatures (accepter/refuser).
* **Informations Entreprise** : Gestion du profil de l'entreprise.

### Pour les Administrateurs
* **Tableau de bord global** : Vue d'ensemble des statistiques de la plateforme.
* **Gestion des utilisateurs** : Administration des comptes candidats et recruteurs (validation, suppression).
* **Gestion des contenus** : Supervision des entreprises et des annonces publiées.

## Stack Technique

Le projet repose sur une architecture client-serveur classique.

### Backend (API)
* **Langage** : Node.js
* **Framework** : Express.js (structure API RESTful).
* **ORM** : Prisma.
* **Base de données** : MySQL / PostgreSQL (selon configuration Prisma).
* **Authentification** : JSON Web Tokens (JWT).

### Frontend (Client)
* **Langage** : JavaScript (Vanilla), HTML5, CSS3.
* **Communication** : Fetch API pour les requêtes vers le backend.

## Prérequis

Avant de lancer le projet, assurez-vous d'avoir installé :
* Node.js (version 14 ou supérieure)
* npm (Node Package Manager)
* Un serveur de base de données (MySQL ou PostgreSQL) en cours d'exécution

## Installation et Configuration

### 1. Clonage du dépôt

```bash
git clone git@github.com:Augustin-Jouan/Job-Board.git
cd Job-Board
```

### 2. Configuration du Backend

Naviguez vers le dossier du serveur :

```bash
cd myapp
```

Installez les dépendances :

```bash
npm install
```

Configurez les variables d'environnement. Créez un fichier `.env` à la racine du dossier `myapp` et renseignez les informations nécessaires (DATABASE_URL, JWT_SECRET, PORT).

Initialisez la base de données avec Prisma :

```bash
npx prisma migrate dev --name init
```

### 3. Lancement du Serveur

Toujours dans le dossier `myapp`, lancez le serveur API :

```bash
npm start
```

### 4. Lancement du Client

Le client est une application statique située dans le dossier `client`. Vous pouvez servir ce dossier avec une extension Live Server (VS Code) ou un serveur HTTP simple.

```bash
cd client
# Exemple avec python
python3 -m http.server 8080
```

Accédez ensuite à l'application via votre navigateur à l'adresse `http://localhost:8080`.

## Structure du Projet

* `client/` : Contient tout le code source frontend (HTML, CSS, JS).
* `myapp/` : Contient le code source backend.
    * `api/` : Définition des routes et controlleurs de l'API.
    * `gateways/` : Couche d'accès aux données.
    * `middlewares/` : Gestion de l'authentification et des droits.
    * `prisma/` : Schéma de base de données et migrations.
 
## Participants

* Augustin JOUAN
* Julian MITCHEL
* Matheo LARCHE
