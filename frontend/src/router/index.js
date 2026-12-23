/**
 * Fichier     : frontend/src/router/index.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Routes du frontend et garde de navigation (pages protégées par la connexion).
 */

import { createRouter, createWebHashHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";
import DashboardView from "../views/DashboardView.vue";
import LoginView from "../views/LoginView.vue";

// Les autres pages sont chargées seulement quand on les ouvre
const routes = [
  // Pages publiques
  { path: "/connexion", name: "connexion", component: LoginView, meta: { publique: true, titre: "Connexion" } },
  { path: "/inscription", name: "inscription", component: () => import("../views/RegisterView.vue"), meta: { publique: true, titre: "Inscription" } },

  // Pages protégées
  { path: "/", name: "apercu", component: DashboardView, meta: { titre: "Aperçu" } },
  { path: "/charges", name: "charges", component: () => import("../views/ChargesView.vue"), meta: { titre: "Charges" } },
  { path: "/categories", name: "categories", component: () => import("../views/CategoriesView.vue"), meta: { titre: "Catégories" } },
  { path: "/objectifs", name: "objectifs", component: () => import("../views/ObjectifsView.vue"), meta: { titre: "Objectifs" } },
  { path: "/objectifs/:id(\\d+)", name: "objectif", component: () => import("../views/ObjectifDetailView.vue"), meta: { titre: "Objectif" } },
  { path: "/profil", name: "profil", component: () => import("../views/ProfileView.vue"), meta: { titre: "Profil" } },

  // Tout le reste
  { path: "/:chemin(.*)*", name: "introuvable", component: () => import("../views/NotFoundView.vue"), meta: { titre: "Page introuvable" } },
];

const router = createRouter({
  // Adresses en « #/charges » : GitHub Pages ne sert que des fichiers, il répondrait 404 à « /charges »
  history: createWebHashHistory(),
  routes,
  scrollBehavior: (vers, depuis, position) => position ?? { top: 0 },
});

// Garde : sans connexion, seules les pages publiques sont accessibles
router.beforeEach((vers) => {
  const auth = useAuthStore();
  if (!vers.meta.publique && !auth.estConnecte) {
    // On garde la page demandée, pour y retourner après la connexion
    return { name: "connexion", query: vers.path === "/" ? {} : { suite: vers.fullPath } };
  }
  if (vers.meta.publique && auth.estConnecte) return { name: "apercu" };
});

// Titre de l'onglet
router.afterEach((vers) => {
  document.title = `${vers.meta.titre} · Oikos`;
});

export default router;
