/**
 * Fichier     : frontend/src/services/demo/demoProjection.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Projection d'un objectif pour le mode démo : mêmes règles et même format de réponse que
 *               backend/src/services/projection.js, où chaque règle est expliquée.
 */

const SCENARIOS = { prudent: 0.01, realiste: 0.03, favorable: 0.05 };
const PLACEMENTS = { compte: [0, 0], obligations: [0.03, 0.05], actions: [0.06, 0.12] };
const DUREE_MAX = 30;
const AGE_RETRAITE = 65;

const arrondir = (valeur) => Math.round(valeur * 100) / 100;

// Intérêts théoriques 5 %, amortissement du 2e rang en 15 ans, entretien 1 %
function chargesTheoriques(prix, fondsPropres) {
  const dette = Math.max(0, prix - fondsPropres);
  return dette * 0.05 + Math.max(0, dette - (prix * 2) / 3) / 15 + prix * 0.01;
}

function expliquer(fonds, revenu, achat, age) {
  if (!fonds) return `À ce rythme, les 20 % de fonds propres ne sont pas atteints en ${DUREE_MAX} ans`;
  if (!revenu) return "Renseigne ton revenu brut annuel pour vérifier la règle du tiers";
  if (!achat) return "Fonds propres atteints, mais les charges théoriques dépassent un tiers de ton revenu brut";
  if (age >= AGE_RETRAITE) return `Tu auras ${age} ans : la banque vérifiera que le bien reste finançable à la retraite`;
  return null;
}

function projeterScenario(objectif, taux, user, depart) {
  const { price, current_savings, monthly_savings } = objectif;
  const series = [{ year: depart, savings: current_savings, contributions: current_savings, interest: 0 }];
  for (let i = 1; i <= DUREE_MAX; i++) {
    const savings = series[i - 1].savings * (1 + taux) + monthly_savings * 12;
    const contributions = series[i - 1].contributions + monthly_savings * 12;
    series.push({ year: depart + i, savings, contributions, interest: savings - contributions });
  }

  const revenu = user.annual_gross_income;
  const respecteTiers = (ligne) => chargesTheoriques(price, ligne.savings) <= revenu / 3;
  const fonds = series.find((ligne) => ligne.savings >= price * 0.2) ?? null;
  const achat = (fonds && revenu && series.find((ligne) => ligne.year >= fonds.year && respecteTiers(ligne))) || null;
  const charges = fonds && chargesTheoriques(price, fonds.savings);
  const reference = achat ?? (revenu ? null : fonds);
  const age = reference && user.birthdate ? reference.year - Number(user.birthdate.slice(0, 4)) : null;

  return {
    rate_percent: arrondir(taux * 100),
    equity_year: fonds?.year ?? null,
    theoretical_annual_cost: fonds && arrondir(charges),
    income_share_percent: fonds && revenu ? arrondir((charges / revenu) * 100) : null,
    third_rule_ok: fonds && revenu ? respecteTiers(fonds) : null,
    purchase_year: achat?.year ?? null,
    age,
    at_retirement_age: age === null ? null : age >= AGE_RETRAITE,
    message: expliquer(fonds, revenu, achat, age),
    series: series.map((l) => ({ ...l, savings: arrondir(l.savings), contributions: arrondir(l.contributions), interest: arrondir(l.interest) })),
  };
}

export function projeterDemo(objectif, user, depart = new Date().getFullYear()) {
  const projeter = (taux) => projeterScenario(objectif, taux, user, depart);
  const scenarios = {};
  for (const [nom, taux] of Object.entries(SCENARIOS)) scenarios[nom] = projeter(taux);
  const investments = {};
  for (const [nom, [min, max]] of Object.entries(PLACEMENTS)) {
    investments[nom] = { low: projeter(min), middle: projeter((min + max) / 2), high: projeter(max) };
  }
  return {
    goal: { id: objectif.id, label: objectif.label, price: objectif.price },
    start_year: depart,
    equity_target: arrondir(objectif.price * 0.2),
    scenarios,
    investments,
  };
}
