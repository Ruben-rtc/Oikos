# Intégration continue (GitHub Actions)

## L'idée en une phrase

À chaque `git push`, GitHub prend ton code, l'installe sur un ordinateur neuf dans le cloud, lance tous les tests, et te dit en quelques minutes si tout passe ✅ ou si quelque chose est cassé ❌.

C'est comme un collègue qui relance tous les tests à ta place, à chaque modification, sans jamais oublier. Tu sais tout de suite si un changement a cassé quelque chose, même dans une partie à laquelle tu n'as pas touché.

## Comment ça marche

```
git push ──▶ GitHub lit .github/workflows/ci.yml ──▶ lance 3 « jobs » sur des machines Linux neuves
                                                       │
           ┌───────────────────────────────────────────┼──────────────────────────────┐
           ▼                                           ▼                              ▼
 1. Backend · tests unitaires           2. Backend · tests Postman          3. Frontend · build
    installe Node 26                       démarre une base MySQL              installe les dépendances
    npm ci                                 crée les tables (schema.sql)        npm run build (Vite)
    vérifie la syntaxe des .js             démarre le serveur
    npm test (node --test)                 lance la collection Postman (Postman CLI)
```

- **Le fichier qui décrit tout :** [`.github/workflows/ci.yml`](../.github/workflows/ci.yml). Chaque étape y est commentée.
- **Quand le workflow se lance :** à chaque push sur `main`, à chaque pull request, ou à la main avec le bouton **Run workflow** dans l'onglet **Actions**.
- **Chaque job démarre de zéro :** il ne voit ni ton `.env`, ni ta base locale, ni ton `node_modules`. C'est ce qui garantit que le projet fonctionne ailleurs que sur ton ordinateur.

## Où voir le résultat

1. **Sur GitHub, dans l'onglet [Actions](https://github.com/Ruben-rtc/Oikos/actions) :** la liste de toutes les exécutions. Clique sur une exécution, puis sur un job : chaque étape s'ouvre avec ce qu'elle a affiché.
2. **À côté de chaque commit** (page d'accueil du dépôt, historique) : une petite pastille ✅, ❌ ou 🟡 (en cours).
3. **Dans une pull request :** la liste des contrôles en bas de la page.
4. **Dans le README :** le badge « CI » en haut, vert ou rouge.

Quand c'est rouge, ouvre le job en échec et descends jusqu'à l'étape marquée ❌ : le message d'erreur est là, comme dans ton terminal.

## Les trois jobs

### 1. Backend · tests unitaires

Il teste **les fonctions de calcul seules**, sans serveur ni base de données : la mensualisation, les échéances, la règle 50/30/20 et la projection.

- **Outil :** le module de test **intégré à Node** (`node:test`), sans aucune dépendance à installer.
- **Où écrire les tests :** dans `backend/tests/unit/`, avec des fichiers dont le nom finit par **`.test.js`** (par exemple `mensualisation.test.js`).
- **En local :** lance `npm test` dans `backend/`. C'est exactement la commande que lance GitHub.
- **Tant qu'il n'y a aucun test,** le job passe : 0 test, 0 échec.

```bash
cd backend
npm test
```

Un test vérifie qu'une fonction renvoie le résultat attendu pour une entrée donnée. Les exemples chiffrés des critères d'acceptation sont faits pour ça, par exemple dans l'US-08 : 240.00 tous les 3 mois → 80.00. Documentation : <https://nodejs.org/api/test.html>.

### 2. Backend · tests Postman

Il teste **l'API complète**, comme le ferait Postman, mais automatiquement :

1. Il démarre un serveur **MySQL 8.4** vide.
2. Il exécute `backend/database/schema.sql` pour créer la base et les tables.
3. Il démarre ton serveur (`node server.js`), avec les variables d'environnement définies dans `ci.yml` à la place du `.env`.
4. Il lance ta collection Postman avec le **Postman CLI**, la version en ligne de commande de Postman. Il lit directement les fichiers YAML de `postman/collections/Oikos/` (format Native Git) : il n'y a rien à exporter. Chaque test écrit dans *Scripts › Post-response* de tes requêtes est vérifié.
5. Il garde le **rapport HTML** des tests : en bas de la page de l'exécution, rubrique **Artifacts**, télécharger `rapport-tests-postman`.

Les requêtes appellent directement `http://localhost:3000` : c'est le port que la CI donne au serveur (`PORT: 3000` dans `ci.yml`).

**`schema.sql` doit être autonome :** il crée la base (`CREATE DATABASE oikos`) puis la sélectionne (`USE oikos;`), car la CI part d'un serveur MySQL vide.

**En local**, c'est exactement la même commande, avec ton serveur démarré (voir la section *Tester l'API avec Postman* du README) :

```bash
npm install -g postman-cli     # une seule fois
postman collection run "postman/collections/Oikos" -r cli,html --reporter-html-export rapport-tests.html
```

### 3. Frontend · build

Il vérifie que l'application Vue **se construit** sans erreur (`npm run build`). C'est le minimum pour savoir que le frontend n'est pas cassé.

## En cas de problème

| Symptôme | Cause probable |
|---|---|
| ❌ à l'étape « Installer les dépendances » | `package-lock.json` n'est pas à jour. Relance `npm install` en local, puis commite le fichier. |
| ❌ à « Vérifier la syntaxe » | Une erreur de syntaxe dans un fichier `.js`. Le nom du fichier et la ligne sont affichés. |
| ❌ à « Lancer les tests unitaires » | Un test échoue. Le nom du test, la valeur attendue et la valeur obtenue sont affichés. |
| ❌ à « Démarrer le serveur » | Le serveur plante au démarrage. Ses logs sont affichés juste en dessous. |
| ❌ à « Créer la base de données » | Une erreur SQL dans `schema.sql`. |
| ❌ à « Lancer la collection Postman » | Une requête n'a pas le résultat attendu. Le Postman CLI affiche la requête et le test en échec ; le rapport HTML (rubrique **Artifacts**) donne le détail. |

## Lien avec GitHub Projects

- **Colonne « En test » :** une user story y passe quand le code est écrit. Elle va dans **Terminé** quand tous ses critères d'acceptation ont leur test **et** que la CI est verte.
- **Dans les messages de commit ou de pull request :** écris `Closes #13` pour fermer automatiquement l'issue n° 13 au moment du merge.

## Publication du site

Le workflow [`pages.yml`](../.github/workflows/pages.yml) construit `frontend/` et le publie sur GitHub Pages à chaque push sur `main` qui touche le frontend. Il faut avoir choisi **GitHub Actions** dans Settings → Pages → Source.
