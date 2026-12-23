/**
 * Fichier     : frontend/src/services/demo/demoApi.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Fausse API du mode démo. Elle répond aux mêmes chemins que le backend, avec le même format
 *               de réponse, mais garde tout dans le navigateur (localStorage). Rien n'est envoyé sur Internet.
 */

import { CLES, lireStockage, ecrireStockage } from "../../utils/constants";
import { ajouterJours, aujourdhui, joursEntre, prochaineEcheance } from "../../utils/dates";
import { ErreurApi } from "../erreurApi";
import { donneesExemple } from "./demoData";
import { projeterDemo } from "./demoProjection";

/* ---------- Stockage ---------- */

// Copie en mémoire, utilisée aussi si localStorage est bloqué
let base = null;

function charger() {
  if (base) return base;
  try {
    base = JSON.parse(lireStockage(CLES.demo));
  } catch {
    base = null; // données abîmées : on repart de l'exemple
  }
  base ??= donneesExemple();
  return base;
}

function enregistrer() {
  ecrireStockage(CLES.demo, JSON.stringify(base));
}

// Remettre les données d'exemple
export function reinitialiserDemo() {
  base = donneesExemple();
  enregistrer();
}

/* ---------- Calculs (mêmes règles que backend/src/services) ---------- */

const arrondir = (valeur) => Math.round(valeur * 100) / 100;

// Charges avec le nom et le type de leur catégorie (le JOIN du backend)
function chargesCompletes() {
  return base.charges.map((charge) => {
    const categorie = base.categories.find((c) => c.id === charge.category_id);
    return { ...charge, category_name: categorie.name, category_type: categorie.type };
  });
}

function mensuel() {
  let total = 0;
  let besoins = 0;
  const charges = chargesCompletes().map((charge) => {
    const cout = charge.amount / charge.frequency_months;
    total += cout;
    if (charge.category_type === "need") besoins += cout;
    return { ...charge, monthly_cost: arrondir(cout) };
  });
  return { charges, total: arrondir(total), total_need: arrondir(besoins), total_want: arrondir(total - besoins) };
}

function echeances(jours) {
  const from = aujourdhui();
  const to = ajouterJours(from, jours);
  const charges = chargesCompletes()
    .map((charge) => {
      const next_due_date = prochaineEcheance(charge.reference_date, charge.frequency_months, from);
      return { ...charge, next_due_date, days_left: joursEntre(from, next_due_date) };
    })
    .filter((charge) => charge.next_due_date <= to)
    .sort((a, b) => a.next_due_date.localeCompare(b.next_due_date));
  return { from, to, charges, total: arrondir(charges.reduce((somme, c) => somme + c.amount, 0)) };
}

function repartition() {
  const revenu = base.user.monthly_net_income;
  if (!revenu) throw new ErreurApi("Renseigne ton revenu net pour calculer la répartition", 400);
  const { total_need, total_want } = mensuel();
  const epargne = revenu - total_need - total_want;
  const part = (montant, ideal) => ({
    amount: arrondir(montant),
    percent: arrondir((montant / revenu) * 100),
    ideal_percent: ideal,
    ideal_amount: arrondir((revenu * ideal) / 100),
  });
  return {
    monthly_net_income: revenu,
    needs: part(total_need, 50),
    wants: part(total_want, 30),
    savings: part(epargne, 20),
    warning: epargne < 0 ? `Tes dépenses dépassent ton revenu net de ${arrondir(-epargne)} CHF par mois` : null,
  };
}

function objectifs() {
  const goals = [...base.goals].sort((a, b) => b.is_main - a.is_main || a.label.localeCompare(b.label));
  const total = arrondir(goals.reduce((somme, o) => somme + o.monthly_savings, 0));
  const revenu = base.user.monthly_net_income;
  const capacite = revenu ? arrondir(revenu - mensuel().total) : null;
  const trop = capacite !== null && total > capacite;
  return {
    goals,
    total_monthly_savings: total,
    savings_capacity: capacite,
    warning: trop
      ? `Tes objectifs demandent ${total} CHF par mois, soit ${arrondir(total - capacite)} CHF de plus que ta capacité d'épargne (${capacite} CHF)`
      : null,
  };
}

/* ---------- Créer, lire, modifier, supprimer ---------- */

// Pour chaque ressource : sa table, le champ qui doit être unique et ses messages
const RESSOURCES = {
  categories: { table: "categories", unique: "name", introuvable: "Catégorie introuvable", doublon: "Nom de catégorie déjà utilisé" },
  charges: { table: "charges", unique: "label", introuvable: "Charge introuvable", doublon: "Charge déjà existante" },
  objectifs: { table: "goals", unique: "label", introuvable: "Objectif introuvable", doublon: "Objectif déjà existant" },
};

function crud(methode, nom, id, corps) {
  const { table, unique, introuvable, doublon } = RESSOURCES[nom];
  const lignes = base[table];
  const ligne = id === null ? null : lignes.find((l) => l.id === id);
  if (id !== null && !ligne) throw new ErreurApi(introuvable, 404);

  if (methode === "GET") {
    if (ligne) {
      if (nom !== "categories") return { ...ligne };
      return { ...ligne, expense_count: base.charges.filter((c) => c.category_id === id).length };
    }
    if (nom === "charges") return chargesCompletes();
    if (nom === "objectifs") return objectifs();
    return [...lignes].sort((a, b) => a.name.localeCompare(b.name));
  }

  if (methode === "DELETE") {
    base[table] = lignes.filter((l) => l.id !== id);
    // Comme ON DELETE CASCADE : les charges partent avec leur catégorie
    if (nom === "categories") base.charges = base.charges.filter((c) => c.category_id !== id);
    return { message: "Supprimé" };
  }

  // POST et PUT : refuser un doublon (dans la même catégorie, pour une charge)
  const existe = lignes.some(
    (l) =>
      l.id !== id &&
      l[unique].toLowerCase() === corps[unique].toLowerCase() &&
      (nom !== "charges" || l.category_id === corps.category_id),
  );
  if (existe) throw new ErreurApi(doublon, 409);

  // Un seul objectif principal
  if (nom === "objectifs" && corps.is_main) lignes.forEach((l) => (l.is_main = false));

  if (methode === "PUT") return { ...Object.assign(ligne, corps) };
  const nouvelle = { id: base.prochainId++, ...corps };
  lignes.push(nouvelle);
  return { ...nouvelle };
}

/* ---------- Aiguillage : même rôle que les routes Express ---------- */

function repondre(methode, chemin, corps) {
  const url = new URL(chemin, "http://demo");
  const [, ressource, parametre, action] = url.pathname.split("/");

  if (url.pathname === "/charges/mensuel") return mensuel();
  if (url.pathname === "/charges/echeances") return echeances(Number(url.searchParams.get("jours") ?? 30));
  if (url.pathname === "/budget/repartition") return repartition();
  if (url.pathname === "/users/me") {
    if (methode === "PUT") Object.assign(base.user, corps);
    if (methode === "DELETE") {
      base = donneesExemple();
      return null;
    }
    return { ...base.user };
  }
  if (action === "projection") return projeterDemo(crud("GET", "objectifs", Number(parametre)), base.user);
  if (RESSOURCES[ressource]) {
    return crud(methode, ressource, parametre === undefined ? null : Number(parametre), corps);
  }
  throw new ErreurApi("Route introuvable", 404);
}

// Point d'entrée, appelé par services/api.js
export async function requeteDemo(methode, chemin, corps) {
  charger();
  const reponse = repondre(methode, chemin, corps);
  if (methode !== "GET") enregistrer();
  return reponse;
}
