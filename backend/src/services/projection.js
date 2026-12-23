/**
 * Fichier     : backend/src/services/projection.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Projection d'un objectif d'achat selon 3 scénarios et 3 placements (règle des 20 % et du tiers).
 */

const { SCENARIOS, PLACEMENTS, REGLES, DUREE_MAX, AGE_RETRAITE } = require("../config/scenarios");
const { arrondir } = require("./mensualisation");

// Épargne année par année : chaque année, elle rapporte des intérêts, puis on ajoute 12 versements.
// La première ligne est l'année en cours : ce qui est déjà épargné.
function projeterEpargne(epargneActuelle, epargneMensuelle, taux, anneeDepart) {
  let epargne = epargneActuelle;
  let versements = epargneActuelle; // ce qui vient de l'utilisateur, sans les intérêts
  const serie = [{ year: anneeDepart, savings: epargne, contributions: versements, interest: 0 }];

  for (let i = 1; i <= DUREE_MAX; i++) {
    epargne = epargne * (1 + taux) + epargneMensuelle * 12;
    versements = versements + epargneMensuelle * 12;
    serie.push({
      year: anneeDepart + i,
      savings: epargne,
      contributions: versements,
      interest: epargne - versements,
    });
  }
  return serie;
}

// Charges théoriques d'un an, comme les calcule la banque : intérêts + amortissement + entretien
function chargesTheoriques(prix, fondsPropres) {
  const dette = Math.max(0, prix - fondsPropres);
  const interets = dette * REGLES.tauxTheorique;
  const deuxiemeRang = Math.max(0, dette - prix * REGLES.partPremierRang);
  const amortissement = deuxiemeRang / REGLES.dureeAmortissement;
  const entretien = prix * REGLES.tauxEntretien;
  return interets + amortissement + entretien;
}

// Message en français quand l'achat n'est pas possible, ou possible seulement à la retraite (sinon null)
function expliquer(anneeFondsPropres, revenuBrut, anneeAchat, age) {
  if (anneeFondsPropres === null) {
    return "À ce rythme, les 20 % de fonds propres ne sont pas atteints en " + DUREE_MAX + " ans";
  }
  if (!revenuBrut) {
    return "Renseigne ton revenu brut annuel pour vérifier la règle du tiers";
  }
  if (anneeAchat === null) {
    return "Fonds propres atteints, mais les charges théoriques dépassent un tiers de ton revenu brut";
  }
  if (age !== null && age >= AGE_RETRAITE) {
    return "Tu auras " + age + " ans : la banque vérifiera que le bien reste finançable à la retraite";
  }
  return null;
}

// Projection complète pour un scénario
function projeterScenario(objectif, taux, revenuBrut, anneeNaissance, anneeDepart) {
  const serie = projeterEpargne(objectif.current_savings, objectif.monthly_savings, taux, anneeDepart);
  const cible = objectif.price * REGLES.partFondsPropres;

  // Règle 1 : première année où l'épargne atteint 20 % du prix
  const ligneFondsPropres = serie.find((ligne) => ligne.savings >= cible) || null;

  // Règle 2 : charges théoriques au plus un tiers du revenu brut (null si le revenu est inconnu)
  const respecteTiers = (ligne) =>
    chargesTheoriques(objectif.price, ligne.savings) <= revenuBrut * REGLES.partRevenuMax;

  let charges = null;
  let partRevenu = null;
  let tiersOk = null;
  let ligneAchat = null;
  if (ligneFondsPropres) {
    charges = chargesTheoriques(objectif.price, ligneFondsPropres.savings);
    if (revenuBrut) {
      partRevenu = (charges / revenuBrut) * 100;
      tiersOk = respecteTiers(ligneFondsPropres);
      // Les deux règles : plus on épargne, plus la dette baisse, donc l'achat peut devenir possible plus tard
      ligneAchat = serie.find((ligne) => ligne.savings >= cible && respecteTiers(ligne)) || null;
    }
  }

  // Âge l'année de l'achat (sans revenu brut : l'année où les fonds propres sont réunis)
  const anneeReference = ligneAchat || (revenuBrut ? null : ligneFondsPropres);
  const age = anneeNaissance && anneeReference ? anneeReference.year - anneeNaissance : null;

  const anneeFondsPropres = ligneFondsPropres ? ligneFondsPropres.year : null;
  const anneeAchat = ligneAchat ? ligneAchat.year : null;

  // On arrondit seulement ici, une fois tous les calculs faits
  return {
    rate_percent: arrondir(taux * 100),
    equity_year: anneeFondsPropres,
    theoretical_annual_cost: charges === null ? null : arrondir(charges),
    income_share_percent: partRevenu === null ? null : arrondir(partRevenu),
    third_rule_ok: tiersOk,
    purchase_year: anneeAchat,
    age: age,
    at_retirement_age: age === null ? null : age >= AGE_RETRAITE,
    message: expliquer(anneeFondsPropres, revenuBrut, anneeAchat, age),
    series: serie.map((ligne) => ({
      year: ligne.year,
      savings: arrondir(ligne.savings),
      contributions: arrondir(ligne.contributions),
      interest: arrondir(ligne.interest),
    })),
  };
}

// Projection d'un objectif dans les 3 scénarios et avec les 3 placements.
// L'année de départ est un paramètre : les tests donnent ainsi toujours le même résultat.
function projeterObjectif(objectif, user, anneeDepart) {
  const anneeNaissance = user.birthdate ? Number(user.birthdate.slice(0, 4)) : null;

  const projeter = (taux) =>
    projeterScenario(objectif, taux, user.annual_gross_income, anneeNaissance, anneeDepart);

  const scenarios = {};
  for (const nom of Object.keys(SCENARIOS)) {
    scenarios[nom] = projeter(SCENARIOS[nom]);
  }

  // HORS PÉRIMÈTRE, généré par l'IA (Claude) : les 3 placements.
  // Chaque placement avec son rendement le plus bas, moyen et le plus haut
  const placements = {};
  for (const nom of Object.keys(PLACEMENTS)) {
    const { min, max } = PLACEMENTS[nom];
    placements[nom] = { low: projeter(min), middle: projeter((min + max) / 2), high: projeter(max) };
  }

  return {
    goal: { id: objectif.id, label: objectif.label, price: objectif.price },
    start_year: anneeDepart,
    equity_target: arrondir(objectif.price * REGLES.partFondsPropres),
    scenarios: scenarios,
    investments: placements,
  };
}

module.exports = { projeterEpargne, chargesTheoriques, projeterObjectif };
