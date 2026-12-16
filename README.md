# Oikos.

[![CI](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml/badge.svg)](https://github.com/Ruben-rtc/Oikos/actions/workflows/ci.yml)

API de budget et de projection d'achat immobilier.

Oikos ramène chaque charge (mensuelle, trimestrielle, annuelle) à un coût mensuel, signale les factures à venir, compare le budget à la règle des 50/30/20 et projette l'épargne selon 3 scénarios pour savoir quand un achat immobilier devient réaliste.

Projet Backend CPNV (module 295) · Ruben ten Cate · SI-CA2a · novembre – décembre 2026.

## Stack

- **Backend** : Node.js + Express, MySQL (mysql2), JWT + bcrypt
- **Frontend (bonus)** : Vue.js 3, Vue Router, Pinia, Vite
- **Tests et documentation** : tests unitaires `node --test`, collection Postman (Native Git) lancée avec le Postman CLI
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

## Tester l'API avec Postman

La collection Postman est enregistrée **dans le dépôt**, au format Postman Native Git : un fichier YAML par requête, rangé en 6 dossiers dans [`postman/collections/Oikos/`](postman/collections/Oikos/). Il n'y a rien à importer.

Les tests se lancent **depuis un terminal** (par exemple celui de VS Code) avec le Postman CLI. L'application Postman n'a **pas besoin d'être ouverte** : elle sert seulement à lire ou modifier les requêtes.

### Prérequis

1. [Node.js](https://nodejs.org/) (pour `npm`).
2. La base `oikos` créée avec `backend/database/schema.sql` (voir [Installation](#installation)).
3. Le Postman CLI, installé une seule fois :

   ```bash
   npm install -g postman-cli
   postman --version      # vérifie l'installation
   ```

### 1. Démarrer l'API

Dans un premier terminal, laisser tourner le serveur pendant les tests :

```bash
cd backend
npm run dev            # API sur http://localhost:3000
```

### 2. Lancer tous les tests

Dans un **deuxième terminal**, à la **racine du dépôt** (`Oikos/`, pas `backend/`) :

```bash
postman collection run "postman/collections/Oikos" -r cli,html --reporter-html-export rapport-tests.html
```

- `cli` affiche le résultat dans le terminal. Résultat attendu dans le tableau final : **150 requêtes, 246 assertions, 0 échec** (colonne *failed* à 0).
- `html` crée en plus le rapport `rapport-tests.html`, à ouvrir dans un navigateur : un résumé (onglet **Summary**) et le détail de chaque requête (onglet **All Requests**). Ce fichier est ignoré par Git.

Le chemin de la collection est relatif : depuis `backend/`, il faudrait écrire `"../postman/collections/Oikos"`.

> **Windows :** si les accents s'affichent mal dans le terminal (`├®` au lieu de `é`), lancer d'abord `chcp 65001`.

### 3. Autres façons de lancer les tests

Avec l'application **Postman Desktop** (version 12 ou plus récente) :

1. Dans la barre de gauche, cliquer sur l'icône **Local Files** (dossier), puis **Open Folder**, et choisir le dossier racine du dépôt (`Oikos/`).
2. En vue **Local**, la collection **Oikos** apparaît avec ses 150 requêtes, rangées en 10 dossiers (un par groupe de user stories).
3. Ouvrir le terminal intégré de Postman (barre du bas, **Terminal**) et lancer la même commande qu'au point 2. Ce terminal fonctionne sans installer le Postman CLI.

Chaque requête peut aussi être envoyée une par une avec **Send**. Le résultat des tests s'affiche alors dans l'onglet **Test Results**. Dans ce cas, envoyer les requêtes dans l'ordre, en commençant par `Register - OK (201)` (voir ci-dessous).

> **Pourquoi pas le bouton Run ?** Depuis la version 12.38.6, le Collection Runner de Postman s'ouvre vide pour les collections Native Git (vue Local). C'est un bug connu et reproduit par l'équipe Postman : [postmanlabs/postman-app-support#14433](https://github.com/postmanlabs/postman-app-support/issues/14433). La commande du point 2 fait exactement le même travail.

### 4. Ce que la collection vérifie

Les requêtes sont rangées en 10 dossiers, exécutés dans cet ordre (champ `order` de chaque fichier) :

#### 1 - Authentification (US-01, US-02)

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 1 | Register - OK (201) | US-01 | 201, le mot de passe n'est pas renvoyé |
| 2 | Register - e-mail déjà utilisé (409) | US-01 | 409 |
| 3 | Register - champ manquant (400) | US-01 | 400 |
| 4 | Register - e-mail invalide (400) | US-01 | 400 |
| 5 | Register - mot de passe court (400) | US-01 | 400 |
| 6 | Register - date invalide (400) | US-01 | 400 |
| 7 | Register - 2e utilisateur (201) | US-01 | 201, 2e compte pour les tests 409 et 404 des dossiers suivants |
| 8 | Login - champ manquant (400) | US-02 | 400 |
| 9 | Login - e-mail inconnu (401) | US-02 | 401 et message générique |
| 10 | Login - mauvais mot de passe (401) | US-02 | 401 et **même** message qu'en 8 |
| 11 | Login - OK (200) | US-02 | 200 et token JWT présent |
| 12 | Login - 2e utilisateur (200) | US-02 | 200, token du 2e utilisateur |

#### 2 - Profil (US-03, US-04)

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 13 | Users - me sans token (401) | US-03 | 401 sans en-tête `Authorization` |
| 14 | Users - me token invalide (401) | US-03 | 401 avec un token falsifié |
| 15 | Users - me OK (200) | US-03, US-04 | 200, profil de l'utilisateur du token, sans mot de passe, date de naissance `2000-01-15` |
| 16 | Users - modifier OK (200) | US-04 | 200, nom et date modifiés, revenus renvoyés en nombres |
| 17 | Users - modifier champ manquant (400) | US-04 | 400 |
| 18 | Users - modifier e-mail invalide (400) | US-04 | 400 |
| 19 | Users - modifier date impossible (400) | US-04 | 400 avec le 30 février (pas 500) |
| 20 | Users - modifier date future (400) | US-04 | 400 |
| 21 | Users - modifier revenu négatif (400) | US-04 | 400 |
| 22 | Users - modifier revenu non numérique (400) | US-04 | 400 |
| 23 | Users - modifier e-mail déjà utilisé (409) | US-04 | 409 avec l'e-mail du 2e utilisateur |
| 24 | Users - modifier sans token (401) | US-03 | 401 |

#### 3 - Catégories (US-05)

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 25 | Categories - créer OK (201) | US-05 | 201, nom et type renvoyés |
| 26 | Categories - créer 2e catégorie (201) | US-05 | 201 |
| 27 | Categories - créer champ manquant (400) | US-05 | 400 |
| 28 | Categories - créer type invalide (400) | US-05 | 400 avec un type autre que `need` / `want` |
| 29 | Categories - créer nom trop long (400) | US-05 | 400 avec 101 caractères (pas 500) |
| 30 | Categories - créer nom déjà utilisé (409) | US-05 | 409 |
| 31 | Categories - créer sans token (401) | US-03 | 401 |
| 32 | Categories - même nom chez un autre utilisateur (201) | US-05 | 201 : deux utilisateurs peuvent avoir le même nom |
| 33 | Categories - liste OK (200) | US-05 | 200, **seulement** mes 2 catégories |
| 34 | Categories - détail OK (200) | US-05 | 200, la bonne catégorie |
| 35 | Categories - détail d'un autre utilisateur (404) | US-05 | 404 |
| 36 | Categories - détail inexistant (404) | US-05 | 404 |
| 37 | Categories - modifier OK (200) | US-05 | 200, nom modifié |
| 38 | Categories - modifier nom déjà utilisé (409) | US-05 | 409 |
| 39 | Categories - modifier type invalide (400) | US-05 | 400 |
| 40 | Categories - modifier d'un autre utilisateur (404) | US-05 | 404 |
| 41 | Categories - supprimer d'un autre utilisateur (404) | US-05 | 404 |
| 42 | Categories - supprimer OK (200) | US-05 | 200 sur une catégorie vide |
| 43 | Categories - supprimer déjà supprimée (404) | US-05 | 404 |

#### 4 - Charges (US-07)

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 44 | Charges - créer OK (201) | US-07 | 201, libellé, montant et fréquence renvoyés |
| 45 | Charges - créer 2e charge (201) | US-07 | 201 |
| 46 | Charges - créer champ manquant (400) | US-07 | 400 |
| 47 | Charges - créer libellé trop long (400) | US-07 | 400 avec 51 caractères (pas 500) |
| 48 | Charges - créer montant négatif (400) | US-07 | 400 |
| 49 | Charges - créer montant non numérique (400) | US-07 | 400 avec `"335"` (texte) |
| 50 | Charges - créer fréquence invalide (400) | US-07 | 400 avec 5 mois (seuls 1, 3, 6, 12) |
| 51 | Charges - créer date impossible (400) | US-07 | 400 avec le 31 février (pas 500) |
| 52 | Charges - créer dans la catégorie d'un autre utilisateur (404) | US-07 | 404 |
| 53 | Charges - créer doublon (409) | US-07 | 409 : même libellé dans la même catégorie (index `UniqueExpense`, pas 500) |
| 54 | Charges - créer sans token (401) | US-03 | 401 |
| 55 | Charges - créer chez un autre utilisateur (201) | US-07 | 201, charge du 2e utilisateur pour les tests 404 |
| 56 | Charges - liste OK (200) | US-07 | 200, **seulement** mes 2 charges |
| 57 | Charges - détail OK (200) | US-07 | 200, avec le nom de la catégorie |
| 58 | Charges - détail d'un autre utilisateur (404) | US-07 | 404 |
| 59 | Charges - modifier OK (200) | US-07 | 200, montant modifié |
| 60 | Charges - modifier montant invalide (400) | US-07 | 400 |
| 61 | Charges - modifier vers la catégorie d'un autre utilisateur (404) | US-07 | 404 : la charge ne change pas de propriétaire |
| 62 | Charges - modifier d'un autre utilisateur (404) | US-07 | 404 |
| 63 | Charges - modifier doublon (409) | US-07 | 409 |
| 64 | Charges - supprimer d'un autre utilisateur (404) | US-07 | 404 |
| 65 | Charges - supprimer OK (200) | US-07 | 200 |
| 66 | Charges - supprimer déjà supprimée (404) | US-07 | 404 |

#### 5 - Catégorie avec charges (US-06)

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 67 | Charges - ajouter une 2e charge à la catégorie (201) | US-06 | 201 |
| 68 | Categories - détail avec nombre de charges (200) | US-06 | 200, `expense_count` = 2 |
| 69 | Categories - supprimer avec ses charges (200) | US-06 | ⚠️ 200, catégorie **et** charges supprimées, `expense_count` = 2 |
| 70 | Charges - charge supprimée avec sa catégorie (404) | US-06 | 404 : supprimée par la cascade |
| 71 | Charges - liste vide après suppression (200) | US-06 | 200, liste vide |

#### 6 - Coût mensuel (US-08)

Au début de ce dossier, le 1er utilisateur n'a plus aucune charge (supprimées au dossier 5). On crée 2 catégories et 7 charges aux fréquences 1, 3, 6 et 12 mois.

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 72 | Mensuel - sans charge (200) | US-08 | 200, liste vide et totaux à 0 (pas d'erreur) |
| 73 | Mensuel - sans token (401) | US-03 | 401 |
| 74 | Categories - créer une catégorie need (201) | US-08 | 201, « Habitation » (`categorieNeedId`) |
| 75 | Categories - créer une catégorie want (201) | US-08 | 201, « Sorties » (`categorieWantId`) |
| 76 | Charges - créer « Loyer » (201) | US-08 | 1500 chaque mois |
| 77 | Charges - créer « Impôts » (201) | US-08 | 600 tous les 6 mois |
| 78 | Charges - créer « Assurance ménage » (201) | US-08 | 335 par an |
| 79 | Charges - créer « Abonnement train » (201) | US-08 | 240 tous les 3 mois |
| 80 | Charges - créer « Cotisation sport » (201) | US-08 | 100 par an |
| 81 | Charges - créer « Cotisation musique » (201) | US-08 | 100 par an |
| 82 | Charges - créer « Cotisation lecture » (201) | US-08 | 100 par an |
| 83 | Mensuel - coût de chaque charge (200) | US-08 | **seulement** mes 7 charges ; 1500 → 1500, 240 / 3 → 80, 600 / 6 → 100, 335 / 12 → 27.92 |
| 84 | Mensuel - totaux du mois et par type (200) | US-08 | `total_need` 1627.92, `total_want` 105 (pas 104.99), `total` 1732.92 : arrondis **après** la somme |

#### 7 - Factures à venir (US-09)

On supprime d'abord les catégories de l'US-08 (et leurs charges, par cascade) pour repartir de zéro. Les dates des charges sont **calculées depuis la date du jour** par le script *Pre-request* de la requête 87, pour que les tests passent n'importe quel jour. Les fins de mois et le 29 février sont vérifiés par les tests unitaires (`backend/tests/unit/echeances.test.js`).

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 85 | Categories - supprimer « Habitation » (nettoyage, 200) | US-08 | 200, nettoyage |
| 86 | Categories - supprimer « Sorties » (nettoyage, 200) | US-08 | 200, nettoyage |
| 87 | Echeances - sans charge (200) | US-09 | 200, liste vide et total 0 ; 30 jours par défaut (`from` = aujourd'hui, `to` = aujourd'hui + 30) |
| 88 | Echeances - sans token (401) | US-03 | 401 |
| 89 | Echeances - jours négatif (400) | US-09 | 400 avec `?jours=-5` |
| 90 | Echeances - jours non numérique (400) | US-09 | 400 avec `?jours=abc` |
| 91 | Echeances - jours décimal (400) | US-09 | 400 avec `?jours=1.5` |
| 92 | Echeances - jours trop grand (400) | US-09 | 400 avec `?jours=400` (maximum 365) |
| 93 | Categories - créer une catégorie pour les factures (201) | US-09 | 201, « Factures » (`categorieEcheancesId`) |
| 94 | Charges - créer « Facture aujourd'hui » (201) | US-09 | 20, mensuelle, échéance aujourd'hui |
| 95 | Charges - créer « Loyer annuel » (201) | US-09 | 1500, annuelle, référence il y a un an |
| 96 | Charges - créer « Facture dans 10 jours » (201) | US-09 | 240, trimestrielle |
| 97 | Charges - créer « Facture dans 30 jours » (201) | US-09 | 50, mensuelle, pile à la limite |
| 98 | Charges - créer « Facture dans 45 jours » (201) | US-09 | 600, semestrielle |
| 99 | Echeances - 30 jours par défaut (200) | US-09 | 4 factures **triées par date** ; aujourd'hui = 0 jour ; échéance du loyer **calculée** (référence + 12 mois) ; limite de 30 jours **incluse** ; total 1810 ; pas les charges du 2e utilisateur |
| 100 | Echeances - 60 jours (200) | US-09 | 5 factures, celle dans 45 jours en dernier ; total 2410 |
| 101 | Echeances - 0 jour, seulement aujourd'hui (200) | US-09 | 1 facture, total 20 |

#### 8 - Répartition du budget (US-10)

On supprime d'abord la catégorie de l'US-09 (et ses charges) pour repartir de zéro, puis on change le revenu net du profil entre les requêtes.

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 102 | Categories - supprimer « Factures » (nettoyage, 200) | US-09 | 200, nettoyage |
| 103 | Users - retirer le revenu net (200) | US-04 | 200, revenu net `null` |
| 104 | Repartition - sans revenu net (400) | US-10 | 400 et le message exact « Renseigne ton revenu net pour calculer la répartition » |
| 105 | Repartition - sans token (401) | US-03 | 401 |
| 106 | Users - revenu net à 0 (200) | US-04 | 200 |
| 107 | Repartition - revenu net à 0 (400) | US-10 | 400, même message (pas de division par 0) |
| 108 | Users - revenu net 6000 (200) | US-04 | 200 |
| 109 | Repartition - aucune charge (200) | US-10 | besoins et envies à 0, épargne 6000 = 100 % |
| 110 | Categories - créer « Logement » (need, 201) | US-10 | 201 (`categorieBesoinsId`) |
| 111 | Categories - créer « Loisirs » (want, 201) | US-10 | 201 (`categorieEnviesId`) |
| 112 | Charges - créer « Loyer » (201) | US-10 | besoin, 2500 par mois |
| 113 | Charges - créer « Assurance maladie » (201) | US-10 | besoin, 3600 par an = 300 par mois |
| 114 | Charges - créer « Voyage » (201) | US-10 | envie, 1200 tous les 3 mois = 400 par mois |
| 115 | Charges - créer « Restaurants » (201) | US-10 | envie, 800 par mois |
| 116 | Repartition - revenu 6000 (200) | US-10 | besoins 2800 (46.67 %), envies 1200 (20 %), épargne 2000 (33.33 %) ; idéal 50/30/20 en % et en CHF ; les 3 parts font le revenu ; pas d'alerte |
| 117 | Users - revenu net 3500 (200) | US-04 | 200 |
| 118 | Repartition - dépenses supérieures au revenu (200) | US-10 | épargne −500 (−14.29 %) et message d'alerte |

#### 9 - Objectifs (US-11)

Le revenu net passe à 6000 ; les charges de l'US-10 restent (besoins 2800, envies 1200) : la capacité d'épargne est de **2000 CHF**. Le 2e utilisateur a son propre objectif (`objectifAutreId`) pour les tests 404.

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 119 | Users - revenu net 6000 pour les objectifs (200) | US-04 | 200 ; capacité d'épargne = 6000 − 2800 − 1200 = 2000 |
| 120 | Objectifs - liste vide (200) | US-11 | liste vide, total 0, capacité 2000, pas d'alerte |
| 121 | Objectifs - créer sans token (401) | US-03 | 401 |
| 122 | Objectifs - créer OK principal (201) | US-11 | 201, champs renvoyés, `is_main` = `true` (booléen, pas 1) |
| 123 | Objectifs - créer épargne actuelle à 0 (201) | US-11 | 201 avec 0 CHF d'épargne actuelle ; sans `is_main` → pas principal |
| 124 | Objectifs - créer champ manquant (400) | US-11 | 400 sans épargne mensuelle |
| 125 | Objectifs - créer prix à 0 (400) | US-11 | 400 |
| 126 | Objectifs - créer prix non numérique (400) | US-11 | 400 avec `"1000"` (texte) |
| 127 | Objectifs - créer épargne négative (400) | US-11 | 400 |
| 128 | Objectifs - créer épargne mensuelle négative (400) | US-11 | 400 |
| 129 | Objectifs - créer is_main invalide (400) | US-11 | 400 avec `"oui"` |
| 130 | Objectifs - créer libellé trop long (400) | US-11 | 400 avec 51 caractères (pas 500) |
| 131 | Objectifs - créer libellé déjà utilisé (409) | US-11 | 409 |
| 132 | Objectifs - même libellé chez un autre utilisateur (201) | US-11 | 201 : libellé unique **par utilisateur** (`objectifAutreId`) |
| 133 | Objectifs - créer un 2e principal (201) | US-11 | 201, « Voiture » principale |
| 134 | Objectifs - liste, principal en premier et alerte (200) | US-11 | **seulement** mes 3 objectifs ; « Voiture » en premier, **un seul** principal ; total 2300 > capacité 2000 → alerte avec l'écart (300 CHF) |
| 135 | Objectifs - détail OK (200) | US-11 | 200, « Maison » n'est plus principale |
| 136 | Objectifs - détail d'un autre utilisateur (404) | US-11 | 404 |
| 137 | Objectifs - détail inexistant (404) | US-11 | 404 |
| 138 | Objectifs - modifier OK et marquer principal (200) | US-11 | 200, même libellé accepté, prix modifié, principale |
| 139 | Objectifs - modifier libellé déjà utilisé (409) | US-11 | 409 |
| 140 | Objectifs - modifier montant invalide (400) | US-11 | 400 |
| 141 | Objectifs - modifier d'un autre utilisateur (404) | US-11 | 404 |
| 142 | Objectifs - liste après changement de principal (200) | US-11 | « Maison » en premier, seule principale |
| 143 | Objectifs - supprimer d'un autre utilisateur (404) | US-11 | 404 |
| 144 | Objectifs - supprimer OK (200) | US-11 | 200 |
| 145 | Objectifs - supprimer déjà supprimé (404) | US-11 | 404 |
| 146 | Objectifs - liste sans alerte (200) | US-11 | total 1800 ≤ capacité 2000 : pas d'alerte |

#### 10 - Suppression du compte (US-04)

| # | Requête | Story | Ce qui est vérifié |
|---|---------|-------|--------------------|
| 147 | Users - supprimer sans token (401) | US-03 | 401 |
| 148 | Users - supprimer OK (204) | US-04 | 204, compte et catégories supprimés |
| 149 | Users - me après suppression (404) | US-04 | 404 : le compte n'existe plus |
| 150 | Users - supprimer le 2e utilisateur (204) | US-04 | 204, nettoie la base |

### Bon à savoir

- **L'ordre compte.** `Register - OK (201)` inscrit un utilisateur avec un e-mail aléatoire (`{{$randomEmail}}`) et le garde dans la variable de collection `emailCree`. Les requêtes 409 et Login réutilisent cet e-mail, avec le mot de passe `motdepasse123`.
- `Login - OK (200)` enregistre le token reçu dans la variable de collection `token`, pour les routes protégées (`Authorization: Bearer {{token}}`).
- `Register - 2e utilisateur (201)` garde l'e-mail d'un deuxième compte dans `emailAutre`, pour vérifier qu'on ne peut pas prendre l'e-mail d'un autre (409).
- Les catégories gardent leurs id dans `categorieId`, `categorieId2` et `categorieAutreId` (celle du 2e utilisateur, qui sert à vérifier les 404). `Login - 2e utilisateur (200)` garde le token du 2e utilisateur dans `token2`.
- Les charges gardent leurs id dans `chargeId`, `chargeId2` et `chargeAutreId` (celle du 2e utilisateur, qui sert à vérifier les 404).
- Les catégories du calcul mensuel gardent leurs id dans `categorieNeedId` et `categorieWantId`, celle des factures à venir dans `categorieEcheancesId`, celles de la répartition dans `categorieBesoinsId` et `categorieEnviesId`.
- Les objectifs gardent leurs id dans `objectifId`, `objectifId2`, `objectifId3` et `objectifAutreId` (celui du 2e utilisateur, qui sert à vérifier les 404).
- Les dates de l'US-09 (`aujourdhui`, `dans10Jours`, `dans30Jours`, `dans45Jours`, `dans60Jours`, `loyerReference`, `loyerEcheance`) sont recalculées à chaque exécution.
- **Les suppressions de compte sont à la fin**, puisqu'elles effacent les utilisateurs dont les autres requêtes se servent.
- La collection supprime à la fin les deux utilisateurs qu'elle a créés (et leurs catégories et charges, par cascade). Si une exécution s'arrête avant la fin, des utilisateurs de test peuvent rester : relancer `backend/database/schema.sql` pour repartir d'une base vide.
- Le hachage du mot de passe (bcrypt) se vérifie dans la base : la colonne `users.password` commence par `$2b$10$`.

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
├── .postman/                     Configuration Postman Native Git
├── postman/collections/Oikos/    Collection Postman (un fichier YAML par requête)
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
