# Sprint 2 · 16 – 27 novembre 2026

**Objectif :** organiser le projet dans GitHub Projects, finir le modèle logique (MLD), créer la base de données, connecter Express à MySQL et commencer les user stories (US-01 à US-06).

## Séances

| Date | Durée | Tâche | Issue | Remarques |
|------|-------|-------|-------|-----------|
| 18.11.2026 | ≈ 15 min | GitHub Project : colonnes, sprints (itérations), labels, milestones et issues | T-03 (#3) | 12 tâches, 13 user stories MVP et 6 bonus, avec critères d'acceptation |
| 18.11.2026 | ≈ 10 min | Décisions de conception : 2 types de catégorie (`need` / `want`), fréquence en mois (1, 3, 6, 12) | #4 | Décisions résumées en commentaire de l'issue #4 |
| 18.11.2026 | ≈ 10 min | Guide du projet par user story (`docs/guide/`) | | |
| 18.11.2026 | ≈ 30 min | MLD : revenus de l'utilisateur facultatifs, prénom, nom et date de naissance obligatoires | T-13 (#32) | |
| 25.11.2026 | ≈ 15 min | MLD terminé : contraintes `Unique*` et `Check*` (conventions CPNV), diagramme en PDF | T-13 (#32) | Clés étrangères avec `ON DELETE CASCADE` |
| 25.11.2026 | ≈ 20 min | Création des tables dans `backend/database/schema.sql` | US-01 (#7) | |
| 25.11.2026 | ≈ 35 min | Connexion à MySQL (pool `mysql2`) et démarrage du serveur Express | T-05 (#5) | Variables dans `.env`, jamais commitées |
| 25.11.2026 | ≈ 1 h 15 | US-01 · Inscription `POST /auth/register` : validation, mot de passe haché avec bcrypt, 409 si l'e-mail existe, 201 | US-01 (#7) | |
| 25.11.2026 | ≈ 25 min | Tests Postman de l'inscription (201, 409, 400), passage à Postman Native Git | US-01 (#7) | Collection enregistrée dans le dépôt en fichiers YAML |

## Difficultés

- **Erreurs de syntaxe SQL dans le MLD** : virgules en trop, nom et type de contrainte mélangés. Corrigé table par table.
- **Connexion MySQL refusée** : le mot de passe du `.env` contient un `#`, qui commence un commentaire. Il faut mettre la valeur entre guillemets.
- **Mauvais port** : `DB_PORT` réglé sur 3006 au lieu de 3306, puis le serveur pas redémarré après la modification du `.env`.
- **Port 3000 déjà pris** par l'extension Live Preview de VS Code.
- **Postman** : en passant en mode Native Git, les requêtes créées avant ont été perdues. Elles sont maintenant des fichiers YAML dans le dépôt.

## Ce que j'ai appris

- Structure d'une API Express : `server.js` → `app.js` → routes → contrôleurs → modèles.
- Requêtes SQL paramétrées (`?`) pour éviter les injections SQL.
- Hachage d'un mot de passe avec bcrypt : on ne stocke jamais le mot de passe en clair.
- Codes HTTP : 201 (créé), 400 (données invalides), 409 (conflit).

## Revue de sprint

- **Terminé :** GitHub Project (T-03), MLD rendu (T-13), base de données, connexion Express – MySQL (T-05), US-01 (inscription).
- **Reporté au sprint 3 :** US-02 à US-06. Le MLD et la mise en place de la base ont pris plus de temps que prévu.
- **Ce que je ferais autrement :** écrire et exécuter le script SQL table par table, au lieu de tout écrire puis de chercher les erreurs. Et enregistrer les requêtes Postman dans le dépôt dès la première.
