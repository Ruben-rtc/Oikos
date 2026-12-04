# Journal de travail — Oikos

Projet Backend CPNV (module 295) · Ruben ten Cate · SI-CA2a

Un fichier par sprint, avec ce qui a été fait séance par séance, les difficultés rencontrées et la revue de fin de sprint. Les tâches renvoient aux issues du [GitHub Project](https://github.com/users/Ruben-rtc/projects/1).

| Sprint | Dates | Objectif | État |
|--------|-------|----------|------|
| [Sprint 1](sprint-1.md) | 4 – 13 nov. 2026 | Cahier des charges, dépôt, CI, MCD | Terminé |
| [Sprint 2](sprint-2.md) | 16 – 27 nov. 2026 | Organisation, MLD, base de données, inscription | Terminé (partiellement reporté) |
| [Sprint 3](sprint-3.md) | 30 nov. – 11 déc. 2026 | Authentification, profil, catégories, charges, calculs | En cours |
| [Sprint 4](sprint-4.md) | 14 – 23 déc. 2026 | Projection, erreurs, documentation, release v1.0 | À venir |

## Comment le journal est tenu

- **Une ligne par séance** de travail, avec la date, la durée, la tâche et l'issue concernée.
- **Les dates et les tâches** viennent de l'historique Git (`git log`) et des issues GitHub fermées.
- **La durée** est à compléter à la main : elle n'apparaît nulle part dans l'historique.
- **À la fin de chaque sprint**, une revue : ce qui est terminé, ce qui est reporté, et pourquoi.

## Utilisation de l'IA

Comme le prévoit la règle du module, l'assistant IA (Claude) a servi de **tuteur** : explications, modèles de code à trous, relecture du code, vérification des routes avec `curl`. Le code de l'application (routes, contrôleurs, modèles, middleware) a été écrit par moi à partir de ces modèles.

Ont été générés avec l'IA, puis relus : le diagramme du MLD en PDF, les fichiers de requêtes Postman (YAML), les tests unitaires (`backend/tests/unit/`), les sections Postman et CI du README, la documentation `docs/ci.md`, le workflow GitHub Actions et ce journal (à partir de l'historique Git).
