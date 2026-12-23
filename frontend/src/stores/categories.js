/**
 * Fichier     : frontend/src/stores/categories.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Liste des catégories et leurs modifications.
 */

import { defineStore } from "pinia";
import * as categoryService from "../services/categoryService";

export const useCategoriesStore = defineStore("categories", {
  state: () => ({
    liste: [],
    charge: false, // vrai quand la liste a été reçue
  }),

  actions: {
    async charger() {
      this.liste = await categoryService.getAll();
      this.charge = true;
    },

    // Avec un id : modifier. Sans id : créer. Puis relire la liste.
    async enregistrer(id, categorie) {
      const resultat = id
        ? await categoryService.update(id, categorie)
        : await categoryService.create(categorie);
      await this.charger();
      return resultat;
    },

    async supprimer(id) {
      await categoryService.remove(id);
      await this.charger();
    },
  },
});
