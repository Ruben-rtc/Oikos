/**
 * Fichier     : frontend/src/utils/theme.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Thème sombre (par défaut) ou clair, mémorisé dans le navigateur.
 */

import { CLES, lireStockage, ecrireStockage } from "./constants";

// Le choix mémorisé, sinon le thème sombre
export function themeMemorise() {
  return lireStockage(CLES.theme) === "clair" ? "clair" : "sombre";
}

// Les tokens CSS dépendent de l'attribut data-theme de <html>
export function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function memoriserTheme(theme) {
  appliquerTheme(theme);
  ecrireStockage(CLES.theme, theme);
}
