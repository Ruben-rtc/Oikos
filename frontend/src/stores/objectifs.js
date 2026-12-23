/**
 * Fichier     : frontend/src/stores/objectifs.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Objectifs d'achat, objectif principal, placement choisi et alerte de capacité d'épargne.
 */

import { defineStore } from "pinia";
import { CLES, PLACEMENTS, ecrireStockage, lireStockage } from "../utils/constants";
import * as objectifService from "../services/objectifService";

// Le dernier placement choisi ; au départ, le compte bancaire (aucune hypothèse de rendement)
function placementMemorise() {
  const valeur = lireStockage(CLES.placement);
  return PLACEMENTS.some((p) => p.valeur === valeur) ? valeur : "compte";
}

export const useObjectifsStore = defineStore("objectifs", {
  state: () => ({
    liste: [],
    projections: {}, // projection de chaque objectif, par id
    totalMensuel: 0,
    capacite: null, // null si le revenu net n'est pas renseigné
    alerte: null,
    placement: placementMemorise(), // le même sur toutes les pages
    charge: false, // vrai quand la liste a été reçue
  }),

  getters: {
    // L'objectif principal, ou le premier s'il n'y en a pas
    principal: (state) => state.liste.find((o) => o.is_main) ?? state.liste[0] ?? null,
  },

  actions: {
    async charger() {
      const reponse = await objectifService.getAll();
      // Les projections en même temps, puis on affiche tout d'un coup
      const projections = await Promise.all(reponse.goals.map((o) => objectifService.getProjection(o.id)));
      this.projections = Object.fromEntries(projections.map((p) => [p.goal.id, p]));
      this.liste = reponse.goals;
      this.totalMensuel = reponse.total_monthly_savings;
      this.capacite = reponse.savings_capacity;
      this.alerte = reponse.warning;
      this.charge = true;
    },

    choisirPlacement(valeur) {
      this.placement = valeur;
      ecrireStockage(CLES.placement, valeur);
    },

    // Avec un id : modifier. Sans id : créer. Puis relire la liste.
    async enregistrer(id, objectif) {
      if (id) await objectifService.update(id, objectif);
      else await objectifService.create(objectif);
      await this.charger();
    },

    async supprimer(id) {
      await objectifService.remove(id);
      await this.charger();
    },
  },
});
