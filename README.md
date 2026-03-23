                           API Blog - UE INF 222 
                           
**Description


Cette API REST permet de gérer un système de blog simple pour la gestion d'un systeme de blog. Elle a été développée dans le cadre des travaux pratiques de l'unité d'enseignement ** INF 222 (Développement Backend) **.

L'application permet de réaliser les opérations ** CRUD ** (Create, Read, Update, Delete) sur des articles de blog stockés dans une base de données locale.

**Technologies Utilisées


- Environnement: Node.js
- Framework : Express.js
- Base de données  SQLite3
- Documentation : Swagger UI (OpenAPI 3.0)
- Tests : Postman


**Etapes de Realisation


Voici les grandes étapes que j'ai suivies pour mettre en place cette solution :

- Initialisation : Création de la structure du projet (MVC) et installation des dépendances via npm.

- Modélisation de la base de données : Création de la table articles avec les champs id, titre, contenu, auteur, date, categorie et tags.

- Développement des Routes : Mise en place des points de terminaison (Endpoints) pour les actions suivantes : 

-POST /api/articles Créer un nouvel article

-GET /api/articles Récupérer tous les articles

-GET /api/articles/:id Récupérer un article par son ID

-GET /api/articles/search Rechercher par titre (ex: ?q=titre)

-PUT /api/articles/:id Modifier un article existant

-DELETE /api/articles/:id Supprimer un article


**Validation et Bonnes Pratiques


Validation : Le serveur vérifie que le titre et l'auteur ne sont pas vides avant toute insertion (Erreur 400).

Codes HTTP : Utilisation des standards (201 pour la création, 404 pour non trouvé, 500 pour erreur serveur).

Séparation : Le projet respecte l'architecture MVC (Modèles, Vues/Routes, Contrôleurs).

**Installation et Lancement

*prerequis: assurez vous d'avoir node.js installer sur votre machine

*installation: cloner ou extraie le zip puis installer les dependances :
 nmp install

*lancement du serveur: entrer node src/app.js

le serveur  demarrera sur:
http://localhost:3000


**Documentation Swagger


Une fois le serveur lancé,la documentation interactive est disponible à l'addresse:
http://localhost:3000/api-docs

# tp22-api-BACKEND

Auteur: noubissie yvana brenda
