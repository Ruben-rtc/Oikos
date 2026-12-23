# Architecture d'Oikos

Deux diagrammes selon le modèle [C4](https://c4model.com/), dans le style d'IcePanel : on part de l'ensemble, puis on zoome dans l'API.

*Hors périmètre du module, généré par l'IA (Claude).*

## 1. Vue d'ensemble

![Utilisateur, interface web, API et base de données](1-vue-ensemble.svg)

## 2. Intérieur de l'API

![app.js, routes, authentification, contrôleurs, services, modèles et erreurs](2-api.svg)

**Le chemin d'une requête :** `app.js` → route → authentification → contrôleur → modèle (SQL) et service (calcul) → réponse JSON.
