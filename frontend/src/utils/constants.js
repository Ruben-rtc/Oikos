/**
 * Fichier     : frontend/src/utils/constants.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Constantes partagées : types de catégorie, fréquences, scénarios de projection, clés du navigateur.
 */

// Types de catégorie de l'API (need / want) et leur couleur (docs/design.md 2.3)
// Besoins en orange, envies en ambre ; l'épargne (bleu) est « ce qui reste », pas un type de catégorie.
export const TYPES_CATEGORIE = [
  { valeur: "need", libelle: "Besoin", couleur: "var(--orange)" },
  { valeur: "want", libelle: "Envie", couleur: "var(--amber)" },
];

// Retrouver le type par sa valeur (« need » → { libelle: "Besoin", … })
export function typeCategorie(valeur) {
  return TYPES_CATEGORIE.find((t) => t.valeur === valeur) ?? TYPES_CATEGORIE[0];
}

// Fréquences autorisées par l'API (en mois), comme la contrainte CheckExpenseFrequency
export const FREQUENCES = [
  { valeur: 1, libelle: "Mensuelle" },
  { valeur: 3, libelle: "Trimestrielle" },
  { valeur: 6, libelle: "Semestrielle" },
  { valeur: 12, libelle: "Annuelle" },
];

// Libellé d'une fréquence (12 → « Annuelle »)
export function libelleFrequence(mois) {
  return FREQUENCES.find((f) => f.valeur === mois)?.libelle ?? `Tous les ${mois} mois`;
}

// Scénarios de rendement de la projection ; leurs taux viennent de l'API
export const SCENARIOS = [
  { valeur: "prudent", libelle: "Prudent" },
  { valeur: "realiste", libelle: "Réaliste" },
  { valeur: "favorable", libelle: "Favorable" },
];

// Part du prix à réunir en fonds propres (aide du formulaire d'objectif)
export const PART_FONDS_PROPRES = 0.2;

// Adresse de l’API (fichier .env : VITE_API_URL)
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Clés utilisées dans le stockage du navigateur (localStorage)
export const CLES = {
  token: "oikos-token",
  mode: "oikos-mode", // "api" ou "demo"
  theme: "oikos-theme",
  demo: "oikos-demo-donnees",
};

// Lire / écrire dans localStorage sans planter (navigation privée, stockage bloqué…)
export function lireStockage(cle) {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
}

export function ecrireStockage(cle, valeur) {
  try {
    if (valeur === null || valeur === undefined) {
      localStorage.removeItem(cle);
    } else {
      localStorage.setItem(cle, valeur);
    }
  } catch {
    // Stockage indisponible : l'application marche quand même, sans mémoriser
  }
}
