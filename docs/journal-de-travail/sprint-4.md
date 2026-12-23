# Sprint 4 · 14 – 23 décembre 2026 (v1.0)

**Objectif :** projection d'achat (US-12), erreurs claires (US-13), documentation Postman complète et publiée (T-07, T-08), commentaires (T-09), README (T-10), release v1.0 le 23.12 (T-12).

## Séances

| Date | Durée | Tâche | Issue | Remarques |
|------|-------|-------|-------|-----------|
| 09.12.2026 | ≈ 25 min | US-11 · Modèle, contrôleur et routes des objectifs (commencé au sprint 3) | US-11 (#17) | Commit « US 11 en cours » : le serveur ne démarrait plus (`require("..config/db")`), CI rouge |
| 16.12.2026 | ≈ 30 min | US-11 · Corrections : noms de fonctions des routes, `typeof` → `"boolean"`, sens de l'alerte, 404, `parseInt(id)`, `/objectifs` | US-11 (#17) | Serveur de nouveau démarré, tous les critères vérifiés avec curl |
| 16.12.2026 | ≈ 5 min | Tests Postman de l'US-11 (28 requêtes) | US-11 (#17), T-11 (#24) | Collection : 150 requêtes, 246 assertions, 0 échec |
| 16.12.2026 | ≈ 10 min | Choix pour l'interface web : Vue.js, mode démo et publication sur GitHub Pages | B-01 (#26) | Bonus avancé : sans interface, le projet était difficile à montrer |
| 23.12.2026 | séance du jour | US-12 · Projection en 3 scénarios `GET /objectifs/:id/projection` : règle des 20 %, règle du tiers, âge, série année par année | US-12 (#18) | **Écrit par l'IA à ma demande**, avec 11 tests unitaires et 10 requêtes Postman. Exemple de contrôle respecté : 2032, 2031, 2030 |
| 23.12.2026 | séance du jour | Interface Vue.js complète : aperçu, charges, catégories, objectifs, projection, profil, mode démo | B-01 (#26), B-02 (#27) | **Écrite par l'IA à ma demande**, d'après ma charte. J'ai demandé les couleurs (une couleur, un sens), le remplacement du vert et la police des titres |
| 23.12.2026 | séance du jour | CORS dans `app.js`, workflow de publication GitHub Pages | B-01 (#26) | Écrits par l'IA. Seules les adresses du frontend sont autorisées |
| 23.12.2026 | séance du jour | README refait, journal complété, contrôle de la checklist de rendu | T-10 (#23), T-06 (#6) | Collection : 160 requêtes, 266 assertions, 0 échec ; 41 tests unitaires |

## Décisions pour l'US-12

- **Capitalisation annuelle** : chaque année, épargne × (1 + taux) + 12 versements. Plus simple que la capitalisation mensuelle, et elle donne l'exemple de contrôle de l'issue.
- **Charges théoriques** : intérêt de 5 % sur la dette, entretien de 1 % du prix, amortissement en 15 ans de la dette au-dessus des deux tiers du prix. Ce sont les valeurs usuelles des banques suisses (sources : [UBS](https://www.ubs.com/ch/fr/services/guide/mortgages-and-financing/lexicon/term/affordability.html), [PostFinance](https://www.postfinance.ch/fr/blog/argent-en-bref/capacite-financiere.html)). Chaque banque peut avoir les siennes.
- **La dette baisse quand l'épargne monte** : la règle du tiers peut donc être remplie quelques années après celle des 20 %.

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

- **Terminé :** US-11 (objectifs), US-12 (projection), T-06 (journal), T-10 (README), et les bonus B-01 (interface web) et B-02 (graphiques).
- **Pas terminé :** US-13 (erreurs claires). Les erreurs de saisie renvoient déjà 400, 401, 404 et 409 avec un message, mais une route inconnue, un JSON invalide ou une erreur du serveur renvoient encore la page HTML d'Express. T-08 (publication de la documentation Postman) n'est pas faite non plus.
- **Ce que je ferais autrement :** faire l'US-12 avant l'interface, et garder la dernière semaine pour finir plutôt que pour ajouter.
