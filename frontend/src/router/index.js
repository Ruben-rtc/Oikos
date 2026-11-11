/**
 * Fichier     : frontend/src/router/index.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Routes du frontend et garde de navigation (pages protégées par le token).
 */

// TODO : créer le routeur (createRouter, createWebHistory)
// TODO : routes publiques :
//   /connexion      -> LoginView
//   /inscription    -> RegisterView
// TODO : routes protégées (meta: { requiresAuth: true }) :
//   /                -> DashboardView
//   /categories      -> CategoriesView
//   /charges         -> ChargesView
//   /objectifs       -> ObjectifsView
//   /objectifs/:id   -> ObjectifDetailView
//   /profil          -> ProfileView
// TODO : garde beforeEach -> rediriger vers /connexion si pas de token
// TODO : exporter le routeur
