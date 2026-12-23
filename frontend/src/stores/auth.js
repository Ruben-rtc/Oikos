/**
 * Fichier     : frontend/src/stores/auth.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Session : token, mode (API ou démo) et utilisateur connecté.
 */

import { defineStore } from "pinia";
import * as authService from "../services/authService";
import * as userService from "../services/userService";
import { CLES, lireStockage, ecrireStockage } from "../utils/constants";
import { useCategoriesStore } from "./categories";
import { useChargesStore } from "./charges";
import { useObjectifsStore } from "./objectifs";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: lireStockage(CLES.token),
    mode: lireStockage(CLES.mode) ?? "api", // "api" ou "demo"
    user: null,
  }),

  getters: {
    estDemo: (state) => state.mode === "demo",
    // En démo, pas besoin de token
    estConnecte: (state) => state.mode === "demo" || Boolean(state.token),
  },

  actions: {
    changerMode(mode) {
      this.mode = mode;
      ecrireStockage(CLES.mode, mode);
    },

    async login(email, motDePasse) {
      this.nouvelleSession();
      const { token } = await authService.login(email, motDePasse);
      this.token = token;
      ecrireStockage(CLES.token, token);
    },

    async register(donnees) {
      this.nouvelleSession();
      await authService.register(donnees);
      // Le compte est créé : on connecte directement
      await this.login(donnees.email, donnees.password);
    },

    entrerEnDemo() {
      this.nouvelleSession();
      this.changerMode("demo");
    },

    // Oublier la session. Les données restent en mémoire jusqu'à la prochaine session :
    // les vider ici ferait planter la page encore affichée pendant la redirection.
    logout() {
      this.token = null;
      this.user = null;
      ecrireStockage(CLES.token, null);
      this.changerMode("api");
    },

    // Repartir de zéro : aucune donnée de la personne précédente
    nouvelleSession() {
      this.logout();
      useCategoriesStore().$reset();
      useChargesStore().$reset();
      useObjectifsStore().$reset();
    },

    async chargerProfil() {
      this.user = await userService.getMe();
    },

    async modifierProfil(profil) {
      this.user = await userService.updateMe(profil);
    },

    async supprimerCompte() {
      await userService.deleteMe();
      this.logout();
    },
  },
});
