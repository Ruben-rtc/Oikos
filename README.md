# Oikos.

[![CI](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml/badge.svg)](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml)

API de budget et de projection d'achat immobilier.

Oikos ramène chaque charge (mensuelle, trimestrielle, annuelle) à un coût mensuel, signale les factures à venir, compare le budget à la règle des 50/30/20 et projette l'épargne selon 3 scénarios pour savoir quand un achat immobilier devient réaliste.

Projet Backend CPNV (module 295) · Ruben ten Cate · SI-CA2a · novembre – décembre 2026.

## Stack

- **Backend** : Node.js + Express, MySQL (mysql2), JWT + bcrypt
- **Frontend (bonus)** : Vue.js 3, Vue Router, Pinia, Vite
- **Tests et documentation** : tests unitaires `node --test`, Postman (Native Git) et Postman CLI
- **Intégration continue** : GitHub Actions, voir [docs/ci.md](docs/ci.md)
- **Gestion de projet** : [GitHub Projects](https://github.com/users/Ruben-rtc/projects/1)
- **Design** : voir [docs/design.md](docs/design.md)

## Installation

Backend (API sur http://localhost:3000) :

```bash
cd backend
npm install
cp .env.example .env   # puis remplir les valeurs
mysql -u root -p < database/schema.sql
npm run dev
npm test               # tests unitaires
```

Frontend (sur http://localhost:5173) :

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Tester l'API avec Postman

La collection Postman est enregistrée **dans le dépôt**, au format Postman Native Git : un fichier YAML par requête, dans [`postman/collections/Oikos/`](postman/collections/Oikos/). Il n'y a rien à importer.

### Prérequis

1. L'API tourne sur http://localhost:3000 (voir [Installation](#installation)) et la base `oikos` a été créée avec `backend/database/schema.sql`.
2. Postman Desktop, version 12 ou plus récente.

### 1. Ouvrir la collection

1. Ouvrir Postman.
2. Dans la barre de gauche, cliquer sur l'icône **Local Files** (dossier), puis **Open Folder**.
3. Choisir le dossier racine du dépôt (`Oikos/`).
4. En vue **Local**, la collection **Oikos** apparaît avec ses 23 requêtes.

### 2. Lancer tous les tests

Ouvrir le terminal intégré de Postman (barre du bas, **Terminal**). Il s'ouvre à la racine du dépôt. Lancer :

```bash
postman collection run "postman/collections/Oikos"
```

Résultat attendu dans le tableau final : **23 requêtes, 32 assertions, 0 échec** (colonne *failed* à 0).

> **Pourquoi pas le bouton Run ?** Depuis la version 12.38.6, le Collection Runner de Postman s'ouvre vide pour les collections Native Git (vue Local). C'est un bug connu et reproduit par l'équipe Postman : [postmanlabs/postman-app-support#14433](https://github.com/postmanlabs/postman-app-support/issues/14433). La commande ci-dessus fait exactement le même travail.
>
> Sans l'application Postman, la même commande fonctionne depuis la racine du dépôt avec le [Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-installation/) installé.

Chaque requête peut aussi être envoyée une par une avec **Send**. Le résultat des tests s'affiche alors dans l'onglet **Test Results**. Dans ce cas, envoyer `Register - OK (201)` en premier (voir ci-dessous).

### 3. Ce que la collection vérifie

Les requêtes s'exécutent dans cet ordre (champ `order` de chaque fichier) :

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 1 | Register - OK (201) | US-01 | 201, le mot de passe n'est pas renvoyé |
| 2 | Register - e-mail déjà utilisé (409) | US-01 | 409 |
| 3 | Register - champ manquant (400) | US-01 | 400 |
| 4 | Register - e-mail invalide (400) | US-01 | 400 |
| 5 | Register - mot de passe court (400) | US-01 | 400 |
| 6 | Register - date invalide (400) | US-01 | 400 |
| 7 | Login - champ manquant (400) | US-02 | 400 |
| 8 | Login - e-mail inconnu (401) | US-02 | 401 et message générique |
| 9 | Login - mauvais mot de passe (401) | US-02 | 401 et **même** message qu'en 8 |
| 10 | Login - OK (200) | US-02 | 200 et token JWT présent |
| 11 | Users - me sans token (401) | US-03 | 401 sans en-tête `Authorization` |
| 12 | Users - me token invalide (401) | US-03 | 401 avec un token falsifié |
| 13 | Users - me OK (200) | US-03, US-04 | 200, profil de l'utilisateur du token, sans mot de passe, date de naissance `2000-01-15` |
| 14 | Users - modifier OK (200) | US-04 | 200, nom et date modifiés, revenus renvoyés en nombres |
| 15 | Users - modifier champ manquant (400) | US-04 | 400 |
| 16 | Users - modifier e-mail invalide (400) | US-04 | 400 |
| 17 | Users - modifier date impossible (400) | US-04 | 400 avec le 30 février (pas 500) |
| 18 | Users - modifier date future (400) | US-04 | 400 |
| 19 | Users - modifier revenu négatif (400) | US-04 | 400 |
| 20 | Users - modifier revenu non numérique (400) | US-04 | 400 |
| 21 | Register - 2e utilisateur (201) | US-04 | 201, prépare le test 409 |
| 22 | Users - modifier e-mail déjà utilisé (409) | US-04 | 409 avec l'e-mail du 2e utilisateur |
| 23 | Users - modifier sans token (401) | US-03 | 401 |

### Bon à savoir

- **L'ordre compte.** `Register - OK (201)` inscrit un utilisateur avec un e-mail aléatoire (`{{$randomEmail}}`) et le garde dans la variable de collection `emailCree`. Les requêtes 409 et Login réutilisent cet e-mail, avec le mot de passe `motdepasse123`.
- `Login - OK (200)` enregistre le token reçu dans la variable de collection `token`, pour les routes protégées (`Authorization: Bearer {{token}}`).
- `Register - 2e utilisateur (201)` garde l'e-mail d'un deuxième compte dans `emailAutre`, pour vérifier qu'on ne peut pas prendre l'e-mail d'un autre (409).
- Chaque exécution crée deux utilisateurs de test dans la base. Pour repartir d'une base vide, relancer `backend/database/schema.sql`.
- Le hachage du mot de passe (bcrypt) se vérifie dans la base : la colonne `users.password` commence par `$2b$10$`.

## Arborescence

```
Oikos/
├── .github/workflows/ci.yml      Intégration continue (GitHub Actions)
├── backend/                      API REST
│   ├── server.js                 Point d'entrée (démarre le serveur)
│   ├── src/
│   │   ├── app.js                Application Express (middlewares + routes)
│   │   ├── config/               Connexion MySQL, taux des 3 scénarios
│   │   ├── middlewares/          Vérification JWT, gestion des erreurs
│   │   ├── routes/               Déclaration des routes par ressource
│   │   ├── controllers/          Lecture de la requête, réponse HTTP
│   │   ├── models/               Requêtes SQL
│   │   ├── services/             Calculs (mensualisation, échéances, 50/30/20, projection)
│   │   └── utils/                Erreur HTTP, validation
│   ├── database/                 schema.sql et seed.sql
│   └── tests/unit/               Tests unitaires des calculs (*.test.js)
├── frontend/                     Bonus : Vue.js
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.js               Création de l'app Vue
│       ├── App.vue               Composant racine
│       ├── router/               Pages et garde d'authentification
│       ├── stores/               État partagé (Pinia) : auth, catégories, charges, objectifs
│       ├── services/             Appels à l'API (fetch + token)
│       ├── views/                Une page par route
│       ├── components/
│       │   ├── ui/               Composants de base du design system
│       │   ├── layout/           En-tête, navigation
│       │   ├── charges/, categories/, objectifs/   Composants métier
│       │   └── charts/           Répartition 50/30/20, projection
│       ├── utils/                Formatage CHF et dates, constantes
│       └── assets/styles/        tokens.css (design), base.css
├── .postman/                     Configuration Postman Native Git
├── postman/collections/Oikos/    Collection Postman (un fichier YAML par requête)
└── docs/                         Design, CI, MCD, MLD, journal de travail
```

## Routes

| Ressource | Routes |
|-----------|--------|
| Auth | `POST /auth/register`, `POST /auth/login` |
| Compte | `GET / PUT / DELETE /users/me` |
| Catégories | `GET /categories`, `GET /categories/:id`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id` |
| Charges | `GET /charges`, `GET /charges/:id`, `POST /charges`, `PUT /charges/:id`, `DELETE /charges/:id` |
| Objectifs | `GET /objectifs`, `GET /objectifs/:id`, `POST /objectifs`, `PUT /objectifs/:id`, `DELETE /objectifs/:id` |
| Calculs | `GET /charges/mensuel`, `GET /charges/echeances?jours=30`, `GET /budget/repartition`, `GET /objectifs/:id/projection` |

Toutes les routes sauf `/auth/*` exigent un token JWT (`Authorization: Bearer <token>`).
