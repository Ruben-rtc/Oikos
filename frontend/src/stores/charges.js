/**
 * Fichier     : frontend/src/stores/charges.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Charges, coût mensuel, échéances et répartition 50/30/20.
 */

import { defineStore } from "pinia";
import * as chargeService from "../services/chargeService";
import * as budgetService from "../services/budgetService";

export const useChargesStore = defineStore("charges", {
  state: () => ({
    liste: [],
    mensuel: null, // { charges, total, total_need, total_want }
    echeances: null, // { from, to, charges, total }
    repartition: null, // null si le revenu net n'est pas renseigné
    charge: false, // vrai quand les données ont été reçues
  }),

  actions: {
    // La liste et le coût mensuel (page Charges)
    async charger() {
      // Requêtes indépendantes : on les envoie en même temps
      const [liste, mensuel] = await Promise.all([chargeService.getAll(), chargeService.getMensuel()]);
      this.liste = liste;
      this.mensuel = mensuel;
      this.charge = true;
    },

    // Les échéances et la répartition (tableau de bord)
    async chargerApercu() {
      const [echeances, repartition] = await Promise.all([
        chargeService.getEcheances(30),
        budgetService.getRepartition().catch((erreur) => {
          // 400 = revenu net manquant : ce n'est pas une panne, la tuile propose de le renseigner
          if (erreur.status === 400) return null;
          throw erreur;
        }),
      ]);
      this.echeances = echeances;
      this.repartition = repartition;
    },

    // Avec un id : modifier. Sans id : créer. Puis relire les données.
    async enregistrer(id, charge) {
      if (id) await chargeService.update(id, charge);
      else await chargeService.create(charge);
      await this.charger();
    },

    async supprimer(id) {
      await chargeService.remove(id);
      await this.charger();
    },
  },
});
