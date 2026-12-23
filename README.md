# Oikos

[![CI](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml/badge.svg)](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml)

**Quand pourras-tu acheter ta maison ?** Oikos lisse tes factures, vérifie ton budget et calcule l'année où l'achat devient possible.

![Aperçu d'Oikos : achat possible en 2031, 64 % des fonds propres réunis, coût mensuel lissé et règle 50/30/20](docs/images/apercu.jpg)

## Ce que fait Oikos

- **Le vrai coût d'un mois :** chaque facture, mensuelle ou annuelle, est ramenée à un coût mensuel.
- **Les factures à venir :** les échéances des 30 prochains jours, fins de mois et années bissextiles comprises.
- **La règle 50/30/20 :** besoins, envies et épargne comparés à l'idéal.
- **La projection d'achat :** trois scénarios de rendement (1 %, 3 %, 5 %) et les deux règles des banques suisses, 20 % de fonds propres et des charges d'au plus un tiers du revenu brut.

## Technologies

| Partie | Outils |
|---|---|
| API | Node.js, Express 5, MySQL, JWT, bcrypt |
| Interface | Vue 3, Vue Router, Pinia, Vite |
| Tests | `node:test`, Postman CLI, GitHub Actions |

## Démarrer

Il faut Node.js et MySQL.

**1. L'API**, sur http://localhost:3000 :

```bash
cd backend
npm install
cp .env.example .env          # puis remplir DB_PASSWORD et JWT_SECRET
mysql -u root -p < database/schema.sql
npm run dev
```

**2. L'interface**, sur http://localhost:5173, dans un deuxième terminal :

```bash
cd frontend
npm install
npm run dev
```

Pour essayer sans base de données ni compte, clique sur **Essayer la démo** : elle marche dans le navigateur, avec des données fictives.

> Dans le `.env`, mets le mot de passe entre guillemets s'il contient un `#`.

## Routes de l'API

Toutes les routes demandent un en-tête `Authorization: Bearer <token>`, sauf `/auth`.

| Route | Méthodes | Rôle |
|---|---|---|
| `/auth/register`, `/auth/login` | POST | Créer un compte, se connecter |
| `/users/me` | GET, PUT, DELETE | Profil et revenus |
| `/categories`, `/categories/:id` | GET, POST, PUT, DELETE | Catégories (besoin ou envie) |
| `/charges`, `/charges/:id` | GET, POST, PUT, DELETE | Charges |
| `/charges/mensuel` | GET | Coût mensuel lissé |
| `/charges/echeances?jours=30` | GET | Factures à venir |
| `/budget/repartition` | GET | Règle 50/30/20 |
| `/objectifs`, `/objectifs/:id` | GET, POST, PUT, DELETE | Objectifs d'achat |
| `/objectifs/:id/projection` | GET | Année d'achat selon 3 scénarios |

## Tests

```bash
cd backend && npm test        # 41 tests unitaires des calculs
```

Avec l'API démarrée, depuis la racine du dépôt (160 requêtes, 266 vérifications) :

```bash
npm install -g postman-cli
postman collection run "postman/collections/Oikos"
```

Les deux sont aussi lancés à chaque push par GitHub Actions ([détails](docs/ci.md)).

## Documentation

- **Base de données :** [MCD](docs/mcd/oikos-mcd.pdf) · [MLD](docs/mld/oikos-mld.pdf) · [script SQL](backend/database/schema.sql)
- **Projet :** [cahier des charges](<docs/Cahier des charges — Oikos.pdf>) · [journal de travail](docs/journal-de-travail/README.md) · [GitHub Project](https://github.com/users/Ruben-rtc/projects/1)
- **Design :** [charte graphique](docs/design.md)

## Auteur

Ruben ten Cate, SI-CA2a. Projet Backend du CPNV (module 295), novembre et décembre 2026.
Une partie du code a été écrite avec l'IA : le détail est dans le [journal de travail](docs/journal-de-travail/README.md#utilisation-de-lia).

Licence : voir [LICENSE](LICENSE).
