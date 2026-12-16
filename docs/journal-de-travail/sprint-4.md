# Sprint 4 · 14 – 23 décembre 2026 (v1.0)

**Objectif :** projection d'achat (US-12), erreurs claires (US-13), documentation Postman complète et publiée (T-07, T-08), commentaires (T-09), README (T-10), release v1.0 le 23.12 (T-12).

## Séances

| Date | Durée | Tâche | Issue | Remarques |
|------|-------|-------|-------|-----------|
| 09.12.2026 | | US-11 · Modèle, contrôleur et routes des objectifs (commencé au sprint 3) | US-11 (#17) | Commit « US 11 en cours » : le serveur ne démarrait plus (`require("..config/db")`), CI rouge |
| 16.12.2026 | | US-11 · Corrections : noms de fonctions des routes, `typeof` → `"boolean"`, sens de l'alerte, 404, `parseInt(id)`, `/objectifs` | US-11 (#17) | Serveur de nouveau démarré, tous les critères vérifiés avec curl |
| 16.12.2026 | | Tests Postman de l'US-11 (28 requêtes) | US-11 (#17), T-11 (#24) | Collection : 150 requêtes, 246 assertions, 0 échec |

## Difficultés

- **Un `require` mal écrit fait tomber tout le serveur** : `objectifModel` est chargé par le contrôleur, chargé par les routes, chargées par `app.js`. `node --check` ne le voit pas, seul le démarrage du serveur (ou la CI) le montre.
- **Corrections pas enregistrées** : vérifier que les fichiers sont enregistrés (Ctrl + S) avant de tester.

## Ce que j'ai appris

- Une fonction de validation partagée par `POST` et `PUT` (`erreurObjectif`) : une règle se change à un seul endroit.
- `=== undefined` au lieu de `!` pour les nombres : `!0` est vrai, et 0 CHF d'épargne est une valeur valide.
- `typeof` renvoie le **nom** du type (`"number"`, `"string"`, `"boolean"`), pas la valeur.
- MySQL renvoie un booléen en `0` / `1` : on le transforme en `true` / `false` dans le modèle.
- `ORDER BY is_main DESC` pour afficher l'objectif principal en premier.

## Revue de sprint

- **Terminé :**
- **Reporté :**
- **Ressenti / ce que je ferais autrement :**
