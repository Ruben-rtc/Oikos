/**
 * Fichier     : frontend/src/utils/theme.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Thème clair (papier) ou sombre (graphite), mémorisé dans le navigateur.
 */

import { CLES, lireStockage, ecrireStockage } from "./constants";

// Le choix mémorisé, sinon le réglage de l'ordinateur
export function themeMemorise() {
  const choix = lireStockage(CLES.theme);
  if (choix === "clair" || choix === "sombre") return choix;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
}

// Les tokens CSS dépendent de l'attribut data-theme de <html>
export function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function memoriserTheme(theme) {
  appliquerTheme(theme);
  ecrireStockage(CLES.theme, theme);
}
