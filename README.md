Partageo

Application web full-stack de covoiturage (projet académique en développement actif — CMC Rabat), articulée autour d'interfaces dédiées aux visiteurs, passagers, conducteurs et administrateurs.

Fonctionnalités principales

Authentification : inscription (avec vérification d'email) et connexion avec redirection selon le rôle (passager, conducteur, admin).

Espace Visiteur : page d'accueil de présentation, arguments clés et témoignages.

Espace Passager : recherche multi-critères (départ, arrivée, date, voyageurs), filtrage dynamique et réservation avec mise à jour des places.

Espace Conducteur : publication de trajets, suivi des réservations sur ses trajets et suppression.

Historique : consultation des réservations effectuées et des trajets proposés (historique.php).

Back-office Admin : tableau de bord avec indicateurs (utilisateurs, trajets, avis), modification des rôles, blocage/déblocage et modération des trajets/avis.

Stack technique

Frontend : React (Create React App), JavaScript, CSS (style.css), Axios

Backend : PHP natif (PDO), JSON, CORS (http://localhost:8000)

Base de données : MySQL (partageo_db)

Conception & Gestion : Figma, UML, Jira, Git / GitLab

Architecture du dépôt

frontend/src/App.js & index.js : routage d'état, appels API et filtrage des trajets

frontend/src/pages/ : VisiteurPage.js, AuthPage.js, PassagerAccueilPage.js, PassagerPage.js, ConducteurPage.js, HistoriquePage.js

frontend/src/components/ : Navbar.js, Footer.js, AdminPage.js, SearchBar.js, TrajetCards.js

frontend/src/assets/style.css : charte graphique (#0D735F, #F59E0B), navbar sticky, tableaux et cartes

backend/ : endpoints PHP/PDO (db.php, registre.php, login.php, ajouter_trajet.php, modifier_trajet.php, reserver.php, historique.php, reservations_conducteur.php, avis.php, modifier_utilisateur.php, ainsi que les routes consommées par App.js : trajets.php, utilisateurs.php, supprimer_trajet.php, supprimer_avis.php)

Installation locale

Créer la base MySQL partageo_db et importer les tables (utilisateurs, trajets, reservations, avis).

Configurer la connexion PDO dans backend/db.php.

Démarrer le serveur PHP sur http://localhost:8000.

Installer les dépendances frontend et lancer l'application React.
