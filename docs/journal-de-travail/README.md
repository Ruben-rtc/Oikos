# Journal de travail — Oikos

Projet Backend CPNV (module 295) · Ruben ten Cate · SI-CA2a

Un fichier par sprint, avec ce qui a été fait séance par séance, les difficultés rencontrées et la revue de fin de sprint. Les tâches renvoient aux issues du [GitHub Project](https://github.com/users/Ruben-rtc/projects/1).

| Sprint | Dates | Objectif | État |
|--------|-------|----------|------|
| [Sprint 1](sprint-1.md) | 4 – 13 nov. 2026 | Cahier des charges, dépôt, CI, MCD | Terminé |
| [Sprint 2](sprint-2.md) | 16 – 27 nov. 2026 | Organisation, MLD, base de données, inscription | Terminé (partiellement reporté) |
| [Sprint 3](sprint-3.md) | 30 nov. – 11 déc. 2026 | Authentification, profil, catégories, charges, calculs | Terminé (US-11 reportée) |
| [Sprint 4](sprint-4.md) | 14 – 23 déc. 2026 | Projection, erreurs, documentation, release v1.0 | Terminé (T-08 et T-12 non faites) |

## Temps par séance

| Date | Horaire | Durée | Travail principal |
|---|---|---|---|
| 11.11.2026 | 13:43 – 16:40 | ≈ 3 h | Dépôt, charte, CI, MCD |
| 18.11.2026 | 15:31 – 16:36 | ≈ 1 h 05 | GitHub Project, MLD |
| 25.11.2026 | 13:50 – 16:39 | ≈ 2 h 50 | MLD, base de données, US-01 |
| 02.12.2026 | 15:54 – 16:39 | ≈ 45 min | US-02, US-03 |
| 03.12.2026 | 10:54 – 12:31, 13:19 – 13:49 | ≈ 2 h | US-04, US-05 |
| 04.12.2026 | 09:23 – 12:24, 13:26 – 14:25 | ≈ 4 h | US-05 à US-09, tests dans la CI |
| 09.12.2026 | 15:48 – 16:40 | ≈ 50 min | US-10, début de l'US-11 |
| 16.12.2026 | 15:59 – 16:45 | ≈ 45 min | US-11 |
| 23.12.2026 | 14:35 – 15:30 | ≈ 55 min | US-12, US-13, interface web, rendu |

La rédaction du cahier des charges (04.11) n'est pas comptée : son horaire n'est enregistré nulle part.

## Comment le journal est tenu

- **Une ligne par tâche**, avec la date, la durée et l'issue concernée.
- **Les horaires** viennent des commits Git et de l'historique de mes échanges avec l'assistant IA.
- **Les durées avec « ≈ » sont des estimations** faites après coup à partir de ces horaires, pas un chronométrage.
- **À la fin de chaque sprint**, une revue : ce qui est terminé, ce qui est reporté, et ce que je ferais autrement.

## Utilisation de l'IA

**US-01 à US-11 (le cœur de l'API).** L'assistant IA (Claude) a servi de **tuteur** : explications, modèles de code à trous, relecture, vérification des routes avec `curl`. J'ai écrit les routes, contrôleurs, modèles, middleware et calculs à partir de ces modèles.

**Écrit par l'IA à ma demande**, puis testé :

- l'**US-12** : `services/projection.js`, `config/scenarios.js`, la fonction `getProjection` et sa route ;
- l'**US-13** : `middlewares/errorHandler.js`, `utils/HttpError.js` et `utils/validation.js` ;
- les **tests unitaires** (`backend/tests/unit/`) et les **requêtes Postman** ;
- le workflow de tests **GitHub Actions** et `docs/ci.md` ;
- le **README**, le diagramme du MLD en PDF et ce **journal**, à partir de l'historique.

### Hors périmètre du projet, généré par l'IA

Ces parties ne sont pas demandées par le module (backend). Elles sont **générées par l'IA (Claude) à ma demande**. Chaque fichier ou bloc concerné porte la mention « Hors périmètre ».

| Partie | Où |
|---|---|
| Interface Vue.js complète et mode démo (bonus B-01, B-02) | `frontend/` |
| Objectif d'épargne modifiable depuis l'aperçu | `EpargneCard.vue`, `EpargneForm.vue` |
| Placements de l'épargne : compte, obligations, actions | `PLACEMENTS` dans `config/scenarios.js`, `investments` dans `services/projection.js`, 3 tests unitaires et 1 requête Postman |
| CORS, pour que l'interface puisse appeler l'API | `backend/src/app.js` |
| Publication sur GitHub Pages | `.github/workflows/pages.yml` |
| Documentation interactive de l'API (Swagger / OpenAPI) | `backend/src/config/swagger.js`, `/docs` dans `backend/src/app.js` et commentaires `@openapi` dans `backend/src/routes/` |
| Diagrammes d'architecture C4 | `docs/architecture/` |
| Lanceur Windows | `demarrer-oikos.bat` |
