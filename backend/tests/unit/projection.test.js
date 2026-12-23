/**
 * Fichier     : backend/tests/unit/projection.test.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Tests unitaires de la projection d'achat en 3 scénarios et 3 placements (US-12).
 *               Lancer avec : npm test (dans backend/)
 */

const test = require("node:test");
const assert = require("node:assert");

const { projeterEpargne, chargesTheoriques, projeterObjectif } = require("../../src/services/projection");

// Exemple de contrôle de l'issue US-12
const appartement = { id: 1, label: "Appartement", price: 720000, current_savings: 92000, monthly_savings: 700 };
const alex = { birthdate: "1996-05-14", annual_gross_income: 132000 };

test("exemple de contrôle : 2032, 2031 et 2030 selon le scénario", () => {
  const { scenarios, equity_target } = projeterObjectif(appartement, alex, 2026);
  assert.strictEqual(equity_target, 144000);
  assert.strictEqual(scenarios.prudent.equity_year, 2032);
  assert.strictEqual(scenarios.realiste.equity_year, 2031);
  assert.strictEqual(scenarios.favorable.equity_year, 2030);
});

test("première année : intérêts sur l'épargne, puis 12 versements", () => {
  const serie = projeterEpargne(92000, 700, 0.03, 2026);
  assert.strictEqual(serie.length, 31); // l'année en cours + 30 ans
  assert.strictEqual(serie[0].savings, 92000);
  assert.strictEqual(serie[1].savings, 103160); // 92000 × 1.03 + 8400
});

test("versements + intérêts = épargne, chaque année", () => {
  for (const ligne of projeterEpargne(92000, 700, 0.05, 2026)) {
    assert.ok(Math.abs(ligne.contributions + ligne.interest - ligne.savings) < 0.001);
  }
});

test("charges théoriques : intérêts 5 % + amortissement du 2e rang + entretien 1 %", () => {
  // Dette 576000 : 28800 + (576000 − 480000) ÷ 15 + 7200 = 42400
  assert.strictEqual(Math.round(chargesTheoriques(720000, 144000)), 42400);
  // Dette sous les 2/3 du prix : plus d'amortissement
  assert.strictEqual(chargesTheoriques(600000, 300000), 21000);
  // Bien payé entièrement : il ne reste que l'entretien
  assert.strictEqual(chargesTheoriques(600000, 700000), 6000);
});

test("les deux règles remplies la même année", () => {
  const { realiste } = projeterObjectif(appartement, alex, 2026).scenarios;
  assert.strictEqual(realiste.third_rule_ok, true);
  assert.strictEqual(realiste.purchase_year, 2031);
  assert.strictEqual(realiste.message, null);
});

test("règle du tiers remplie plus tard que les 20 %", () => {
  const user = { ...alex, annual_gross_income: 115000 };
  const { realiste } = projeterObjectif(appartement, user, 2026).scenarios;
  assert.strictEqual(realiste.equity_year, 2031);
  assert.strictEqual(realiste.third_rule_ok, false);
  assert.ok(realiste.purchase_year > 2031);
});

test("revenu trop bas : fonds propres atteints, mais achat impossible", () => {
  const user = { ...alex, annual_gross_income: 15000 };
  const { prudent } = projeterObjectif(appartement, user, 2026).scenarios;
  assert.strictEqual(prudent.equity_year, 2032);
  assert.strictEqual(prudent.purchase_year, null);
  assert.match(prudent.message, /un tiers de ton revenu brut/);
});

test("revenu brut inconnu : la règle du tiers n'est pas vérifiée", () => {
  const user = { ...alex, annual_gross_income: null };
  const { realiste } = projeterObjectif(appartement, user, 2026).scenarios;
  assert.strictEqual(realiste.equity_year, 2031);
  assert.strictEqual(realiste.third_rule_ok, null);
  assert.strictEqual(realiste.purchase_year, null);
  assert.match(realiste.message, /Renseigne ton revenu brut/);
});

test("jamais atteint en 30 ans : année null et message", () => {
  const objectif = { ...appartement, current_savings: 1000, monthly_savings: 0 };
  const { favorable } = projeterObjectif(objectif, alex, 2026).scenarios;
  assert.strictEqual(favorable.equity_year, null);
  assert.strictEqual(favorable.purchase_year, null);
  assert.strictEqual(favorable.age, null);
  assert.match(favorable.message, /pas atteints en 30 ans/);
});

test("fonds propres déjà réunis : année en cours", () => {
  const objectif = { ...appartement, current_savings: 144000 };
  assert.strictEqual(projeterObjectif(objectif, alex, 2026).scenarios.prudent.equity_year, 2026);
});

test("âge l'année de l'achat, signalé dès 65 ans", () => {
  const jeune = projeterObjectif(appartement, alex, 2026).scenarios.realiste;
  assert.strictEqual(jeune.age, 35); // 2031 − 1996
  assert.strictEqual(jeune.at_retirement_age, false);

  const senior = projeterObjectif(appartement, { ...alex, birthdate: "1966-01-01" }, 2026).scenarios.realiste;
  assert.strictEqual(senior.age, 65); // 2031 − 1966
  assert.strictEqual(senior.at_retirement_age, true);
  assert.match(senior.message, /65 ans/);
});

// HORS PÉRIMÈTRE, généré par l'IA (Claude) : les 3 placements
test("placements : compte 0 %, obligations 3 à 5 %, actions 6 à 12 %", () => {
  const { compte, obligations, actions } = projeterObjectif(appartement, alex, 2026).investments;
  const taux = (p) => [p.low.rate_percent, p.middle.rate_percent, p.high.rate_percent];
  assert.deepStrictEqual(taux(compte), [0, 0, 0]);
  assert.deepStrictEqual(taux(obligations), [3, 4, 5]);
  assert.deepStrictEqual(taux(actions), [6, 9, 12]);
});

test("compte bancaire : aucun intérêt, seuls les versements comptent", () => {
  const { middle } = projeterObjectif(appartement, alex, 2026).investments.compte;
  assert.strictEqual(middle.equity_year, 2033); // (144000 − 92000) ÷ 8400 = 6.2, donc 7 ans
  assert.ok(middle.series.every((ligne) => ligne.interest === 0));
});

test("un rendement plus haut ne retarde jamais l'achat", () => {
  const { obligations, actions } = projeterObjectif(appartement, alex, 2026).investments;
  assert.strictEqual(obligations.low.equity_year, 2031);
  assert.strictEqual(obligations.high.equity_year, 2030);
  assert.strictEqual(actions.low.equity_year, 2030);
  assert.strictEqual(actions.high.equity_year, 2029);
});
