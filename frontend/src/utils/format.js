/**
 * Fichier     : frontend/src/utils/format.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Mise en forme des montants, pourcentages et dates à la suisse (docs/design.md 3.4 et 8).
 */

import { joursEntre, aujourdhui } from "./dates";

// Vrai signe moins (U+2212) : même largeur que le +
const MOINS = "−";
// Espace fine insécable, avant % (« 64 % »)
const ESPACE_FINE = " ";

// Format suisse : apostrophe pour les milliers, point décimal (1’250.50).
// « de-CH » et pas « fr-CH » : les navigateurs écrivent 1 250,50 pour la Suisse romande.
const deuxDecimales = new Intl.NumberFormat("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sansDecimale = new Intl.NumberFormat("de-CH", { maximumFractionDigits: 0 });

function nombre(valeur, format) {
  // Selon le navigateur, l'apostrophe est droite (') ou typographique (’) : on garde la seconde
  return format.format(Math.abs(Number(valeur) || 0)).replace(/'/g, "’");
}

/**
 * Montant avec 2 décimales : « 1’250.00 CHF ».
 * signe = "depense" → « −1’250.00 CHF » ; signe = "gain" → « +1’250.00 CHF » ; sinon pas de signe.
 * Le signe porte le sens, pas la couleur seule (accessibilité).
 */
export function formatMontant(valeur, { signe = null, devise = true } = {}) {
  let prefixe = "";
  if (signe === "depense") prefixe = MOINS;
  if (signe === "gain") prefixe = "+";
  // Montant négatif (épargne négative…) : toujours le vrai signe moins
  if (signe === null && Number(valeur) < 0) prefixe = MOINS;
  return prefixe + nombre(valeur, deuxDecimales) + (devise ? " CHF" : "");
}

// Montant arrondi, pour un objectif ou une projection : « 144’000 CHF »
export function formatMontantArrondi(valeur) {
  const prefixe = Number(valeur) < 0 ? MOINS : "";
  return prefixe + nombre(valeur, sansDecimale) + " CHF";
}

// Montant abrégé, pour un axe de graphique : « 144k »
export function formatAbrege(valeur) {
  const v = Number(valeur) || 0;
  if (Math.abs(v) >= 1000000) return (v / 1000000).toFixed(1).replace(".0", "") + "M";
  if (Math.abs(v) >= 1000) return Math.round(v / 1000) + "k";
  return String(Math.round(v));
}

// Pourcentage avec espace fine : « 46.67 % »
export function formatPourcent(valeur, decimales = 0) {
  const v = Number(valeur) || 0;
  const texte = decimales > 0 ? v.toFixed(decimales).replace(/\.?0+$/, "") : String(Math.round(v));
  return texte.replace("-", MOINS) + ESPACE_FINE + "%";
}

// Transformer « AAAA-MM-JJ » en Date locale (sans décalage de fuseau horaire)
function enDate(texte) {
  const [a, m, j] = String(texte).slice(0, 10).split("-").map(Number);
  return new Date(a, m - 1, j);
}

// Date courte pour les listes : « 14 déc. »
export function formatDateCourte(texte) {
  return enDate(texte).toLocaleDateString("fr-CH", { day: "numeric", month: "short" });
}

// Date pour les tableaux : « 23.12.2026 »
export function formatDate(texte) {
  return enDate(texte).toLocaleDateString("fr-CH", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// Date longue pour l'en-tête : « Mercredi 16 décembre 2026 »
export function formatDateLongue(texte = aujourdhui()) {
  const t = enDate(texte).toLocaleDateString("fr-CH", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return t.charAt(0).toUpperCase() + t.slice(1).replace(",", "");
}

// Jour et mois séparés, pour la pastille de date des échéances (6.7)
export function partiesDate(texte) {
  const d = enDate(texte);
  return {
    jour: d.getDate(),
    mois: d.toLocaleDateString("fr-CH", { month: "short" }).replace(".", ""),
  };
}

// « aujourd'hui », « demain », « dans 3 jours »
export function formatJoursRestants(texte) {
  const jours = joursEntre(aujourdhui(), String(texte).slice(0, 10));
  if (jours === 0) return "Aujourd’hui";
  if (jours === 1) return "Demain";
  return `Dans ${jours} jours`;
}

/**
 * Lire un montant tapé par l'utilisateur : « 1'250.50 », « 1250,5 » ou « 1 250 » → nombre.
 * Renvoie null si le champ est vide, NaN si ce n'est pas un nombre.
 */
export function lireMontant(texte) {
  const propre = String(texte ?? "").replace(/['’\s]/g, "").replace(",", ".");
  if (propre === "") return null;
  return Number(propre);
}
