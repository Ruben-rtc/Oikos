# Sprint 3 · 30 novembre – 11 décembre 2026

**Objectif :** terminer les user stories reportées (US-02 à US-06), gérer les charges (US-07), puis les calculs (US-08 à US-10) et les objectifs (US-11).

## Séances

| Date | Durée | Tâche | Issue | Remarques |
|------|-------|-------|-------|-----------|
| 02.12.2026 | ≈ 15 min | US-02 · Connexion `POST /auth/login` : vérification avec `bcrypt.compare`, token JWT | US-02 (#8) | Même message d'erreur pour un e-mail inconnu et un mauvais mot de passe |
| 02.12.2026 | ≈ 10 min | README : comment lancer la collection Postman | T-10 (#23) | Le bouton Run de Postman est vide pour les collections Native Git (bug Postman #14433) |
| 02.12.2026 | ≈ 10 min | US-03 · Middleware `auth` : lit `Authorization: Bearer <token>`, 401 sans token ou avec un token invalide | US-03 (#9) | |
| 02.12.2026 | ≈ 10 min | US-04 · `GET /users/me` : profil de l'utilisateur connecté, sans le mot de passe | US-04 (#10) | Date de naissance décalée d'un jour (fuseau horaire) : corrigé avec `dateStrings: true` |
| 03.12.2026 | ≈ 45 min | US-04 · `PUT /users/me` : validation (400), e-mail d'un autre compte (409) | US-04 (#10) | Revenus renvoyés en texte : corrigé avec `decimalNumbers: true` |
| 03.12.2026 | ≈ 15 min | Dates impossibles (30 février) refusées dans l'inscription et le profil | US-01, US-04 | Avant : erreur 500 de MySQL ; maintenant : 400 |
| 03.12.2026 | ≈ 30 min | Tests Postman du profil (US-03, US-04) | US-04 (#10) | |
| 03.12.2026 | ≈ 20 min | US-05 · `POST /categories` : validation, nom trop long, 409 si le nom existe déjà chez moi | US-05 (#11) | Deux utilisateurs peuvent avoir une catégorie du même nom |
| 03.12.2026 | ≈ 10 min | US-04 · `DELETE /users/me` : supprime le compte et toutes ses données | US-04 (#10) | Grâce aux `ON DELETE CASCADE` du MLD |
| 04.12.2026 | ≈ 10 min | US-05 · `GET`, `PUT`, `DELETE /categories` : 404 si la catégorie n'est pas à moi | US-05 (#11) | `WHERE id = ? AND user_id = ?` dans chaque requête |
| 04.12.2026 | ≈ 15 min | Collection Postman rangée en dossiers par user story, lancée avec le Postman CLI | T-07 (#20) | Rapport HTML (`-r cli,html`) ; tests lancés depuis le terminal de VS Code |
| 04.12.2026 | ≈ 1 h | US-07 · CRUD des charges : validation (montant, fréquence 1/3/6/12, date), 404, 409 | US-07 (#13) | `JOIN` avec `categories`, car la table des charges n'a pas de `user_id` |
| 04.12.2026 | ≈ 15 min | US-06 · Nombre de charges sur `GET` et `DELETE /categories/:id` | US-06 (#12) | Compté **avant** la suppression, sinon la cascade a déjà tout effacé |
| 04.12.2026 | ≈ 5 min | Tests Postman des charges et de la suppression d'une catégorie avec charges | US-06, US-07 | 75 requêtes, 95 assertions, 0 échec |
| 04.12.2026 | ≈ 30 min | US-08 · `GET /charges/mensuel` : coût mensuel de chaque charge, total du mois et par type | US-08 (#14) | Totaux arrondis **après** la somme (3 × 8.33 = 24.99, mais 3 × 100/12 = 25) |
| 04.12.2026 | ≈ 10 min | Tests unitaires du calcul (`node:test`, 7 tests) et tests Postman de l'US-08 | US-08 (#14), T-11 (#24) | Tests unitaires écrits par l'IA à ma demande ; collection : 88 requêtes, 118 assertions, 0 échec |
| 04.12.2026 | ≈ 25 min | US-09 · Service `echeances` : prochaine échéance calculée depuis la date de référence, fins de mois, 29 février | US-09 (#15) | Toujours repartir de la date de **référence** (référence + n × fréquence), sinon une charge au 31 reste bloquée au 28 après février |
| 04.12.2026 | ≈ 30 min | US-09 · `GET /charges/echeances?jours=30` : `req.query`, 30 par défaut, 400 si négatif, décimal, texte ou > 365 | US-09 (#15) | |
| 04.12.2026 | ≈ 5 min | Tests unitaires (14 tests) et tests Postman de l'US-09 | US-09 (#15), T-11 (#24) | Tests unitaires écrits par l'IA à ma demande ; dates Postman calculées depuis le jour même ; collection : 105 requêtes, 152 assertions, 0 échec |
| 09.12.2026 | ≈ 15 min | US-10 · Service `repartition` : besoins, envies et épargne en CHF et en % du revenu net, comparés à 50/30/20 | US-10 (#16) | L'épargne est ce qui reste ; réutilise `resumeMensuel` de l'US-08 (coûts mensuels) |
| 09.12.2026 | ≈ 10 min | US-10 · `GET /budget/repartition` : 400 sans revenu net (ou 0), alerte si les dépenses dépassent le revenu ; routes du budget branchées dans `app.js` | US-10 (#16) | Besoins et envies inversés dans l'appel du service : l'ordre des arguments compte |
| 09.12.2026 | ≈ 5 min | Tests unitaires (9 tests) et tests Postman de l'US-10 | US-10 (#16), T-11 (#24) | Tests unitaires écrits par l'IA à ma demande ; collection : 122 requêtes, 185 assertions, 0 échec |

## Difficultés

- **Faille de sécurité dans `PUT /charges/:id`** : on pouvait déplacer sa charge dans la catégorie d'un autre utilisateur. Corrigé en vérifiant dans le contrôleur que la nouvelle catégorie m'appartient (404 sinon).
- **Erreurs 500 de MySQL** quand une valeur dépasse la colonne (nom de plus de 100 caractères, libellé de plus de 50). Corrigé avec des vérifications de longueur qui renvoient 400.
- **Noms de fonctions qui ne correspondent pas** entre la route et le `module.exports` du contrôleur : le serveur ne démarrait plus (`argument handler must be a function`).
- **Un deuxième `module.exports = {}`** resté en bas d'un fichier remplaçait le premier.
- **Postman** : le Collection Runner s'ouvre vide, et l'onglet de l'historique affiche « Fetch Failed », car la collection est locale. Les tests passent par le Postman CLI.

## Ce que j'ai appris

- JWT : créer un token à la connexion (`jwt.sign`) et le vérifier dans un middleware (`jwt.verify`).
- Middleware Express et `next()`, `router.use(auth)` pour protéger toutes les routes d'un fichier.
- `req.params` (texte) et `req.body`, et pourquoi `5 !== "5"`.
- Jointures SQL (`JOIN`), alias et `ON DELETE CASCADE`.
- Attraper une erreur MySQL (`ER_DUP_ENTRY`) avec `try/catch` pour renvoyer 409 au lieu de 500.
- Tester une API automatiquement avec Postman : variables de collection, ordre des requêtes, assertions.
- Tests unitaires avec `node:test` : passer la date du jour en paramètre pour que le résultat ne change pas d'un jour à l'autre.
- Calculs de dates : `Date.UTC`, le « jour 0 » d'un mois pour trouver son dernier jour, comparer des dates texte `AAAA-MM-JJ` avec `<` et `<=`.
- `req.query` pour les paramètres après le `?` dans l'URL (toujours du texte, comme `req.params`).
- JavaScript associe les arguments d'une fonction **par position** : inverser deux valeurs ne donne aucune erreur, mais un résultat faux (d'où l'intérêt des tests).
- Majuscules et minuscules comptent : `req.UserId` n'est pas `req.userId`.

## Revue de sprint

- **Terminé :** US-02, US-03, US-04, US-05, US-06, US-07, US-08, US-09, US-10.
- **Reporté au sprint 4 :** US-11 (objectifs), commencée le 09.12.
- **Ce que je ferais autrement :** démarrer le serveur après chaque petite modification. La plupart de mes blocages venaient d'un nom mal recopié entre deux fichiers, visible tout de suite au démarrage.
