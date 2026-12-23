/**
 * Fichier     : frontend/src/utils/chargement.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Chargement des données d'une page : en cours, erreur, réessayer.
 */

import { onMounted, ref } from "vue";

/**
 * Lance la fonction au montage de la page et suit son état.
 * Exemple : const { enCours, erreur, relancer } = useChargement(() => store.charger());
 */
export function useChargement(fonction) {
  const enCours = ref(true);
  const erreur = ref("");

  async function relancer() {
    enCours.value = true;
    erreur.value = "";
    try {
      await fonction();
    } catch (e) {
      erreur.value = e.message;
    } finally {
      enCours.value = false;
    }
  }

  onMounted(relancer);
  return { enCours, erreur, relancer };
}
