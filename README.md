# Oikos

[![CI](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml/badge.svg)](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml)

**Quand pourras-tu acheter ta maison ?** Oikos lisse tes factures, vérifie ton budget et calcule l'année où l'achat devient possible.

![Aperçu d'Oikos : achat possible en 2031, 64 % des fonds propres réunis, répartition du revenu et charges par mois](docs/images/apercu.jpg)

## Ce que fait Oikos

- **Le vrai coût d'un mois :** chaque facture, mensuelle ou annuelle, est ramenée à un coût mensuel.
- **Les factures à venir :** les échéances des 30 prochains jours, fins de mois et années bissextiles comprises.
- **La règle 50/30/20 :** besoins, envies et épargne comparés à l'idéal.
- **La projection d'achat :** trois scénarios de rendement (1 %, 3 %, 5 %) et les deux règles des banques suisses, 20 % de fonds propres et des charges d'au plus un tiers du revenu brut.
- **Le placement de l'épargne :** compte bancaire (0 %), obligations (3 à 5 %) ou actions (6 à 12 %). Ce sont des hypothèses, pas des rendements garantis.

## Technologies

| Partie | Outils |
|---|---|
| API | Node.js, Express 5, MySQL, JWT, bcrypt |
| Interface | Vue 3, Vue Router, Pinia, Vite |
| Tests | `node:test`, Postman CLI, GitHub Actions |

## Démarrer

**Sous Windows, le plus simple :** double-clique sur `demarrer-oikos.bat`. Il installe ce qui manque, lance l'API et l'interface, puis ouvre le navigateur. Sans base de données, clique sur **Essayer la démo**.

À la main, avec Node.js et MySQL :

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

La démo marche dans le navigateur, sans compte, avec des données fictives.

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
| `/objectifs/:id/projection` | GET | Année d'achat selon 3 scénarios et 3 placements |

Toutes les erreurs renvoient un JSON `{ "message": "…" }` avec le bon code : 400, 401, 404, 409 ou 500.

Une documentation interactive (Swagger), générée depuis les commentaires `@openapi` des routes, est accessible sur http://localhost:3000/docs quand l'API est lancée.

## Tests

```bash
cd backend && npm test        # 51 tests unitaires
```

Avec l'API démarrée, depuis la racine du dépôt (169 requêtes, 293 vérifications) :

```bash
npm install -g postman-cli
postman collection run "postman/collections/Oikos"
```

Les deux sont aussi lancés à chaque push par GitHub Actions ([détails](docs/ci.md)).

## Documentation

- **API (Swagger) :** http://localhost:3000/docs (générée depuis les commentaires `@openapi` des routes, quand l'API tourne)
- **Architecture :** [diagrammes C4](docs/architecture/README.md)
- **Base de données :** [MCD](docs/mcd/oikos-mcd.pdf) · [MLD](docs/mld/oikos-mld.pdf) · [script SQL](backend/database/schema.sql)
- **Projet :** [cahier des charges](<docs/Cahier des charges — Oikos.pdf>) · [journal de travail](docs/journal-de-travail/README.md) · [GitHub Project](https://github.com/users/Ruben-rtc/projects/1)
- **Design :** [charte graphique](docs/design.md)

## Auteur

Ruben ten Cate, SI-CA2a. Projet Backend du CPNV (module 295), novembre et décembre 2026.
Une partie du code a été écrite avec l'IA. Tout ce qui sort du périmètre du module (interface web, objectif d'épargne, placements, documentation Swagger, lanceur) a été généré par l'IA et porte la mention « Hors périmètre » : le détail est dans le [journal de travail](docs/journal-de-travail/README.md#utilisation-de-lia).

Licence : voir [LICENSE](LICENSE).
