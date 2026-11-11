# Oikos.

[![CI](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml/badge.svg)](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml)

API de budget et de projection d'achat immobilier.

Oikos ramène chaque charge (mensuelle, trimestrielle, annuelle) à un coût mensuel, signale les factures à venir, compare le budget à la règle des 50/30/20 et projette l'épargne selon 3 scénarios pour savoir quand un achat immobilier devient réaliste.

Projet Backend CPNV (module 295) · Ruben ten Cate · SI-CA2a · novembre – décembre 2026.

## Stack

- **Backend** : Node.js + Express, MySQL (mysql2), JWT + bcrypt
- **Frontend (bonus)** : Vue.js 3, Vue Router, Pinia, Vite
- **Tests et documentation** : tests unitaires `node --test`, Postman / Newman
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
├── postman/                      Collection Postman exportée (*.postman_collection.json)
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
