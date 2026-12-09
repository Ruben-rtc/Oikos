/**
 * Fichier     : backend/tests/unit/repartition.test.js
 * Auteur      : Ruben ten Cate
 * Date        : 09.12.2026
 * Description : Tests unitaires de la répartition besoins / envies / épargne comparée à 50/30/20 (US-10).
 *               Lancer avec : npm test (dans backend/)
 */

// Outils de test intégrés à Node (aucune dépendance à installer)
const test = require("node:test");
const assert = require("node:assert");

// La fonction à tester
const { calculerRepartition } = require("../../src/services/repartition");

// Exemple : revenu 6000, besoins 2800, envies 1200 → épargne 2000
test("besoins, envies et épargne en CHF et en % du revenu net", () => {
    const resultat = calculerRepartition(6000, 2800, 1200);

    assert.strictEqual(resultat.monthly_net_income, 6000);
    assert.strictEqual(resultat.needs.amount, 2800);
    assert.strictEqual(resultat.needs.percent, 46.67);     // 2800 ÷ 6000 × 100 = 46.666…
    assert.strictEqual(resultat.wants.amount, 1200);
    assert.strictEqual(resultat.wants.percent, 20);
    assert.strictEqual(resultat.savings.amount, 2000);     // 6000 − 2800 − 1200
    assert.strictEqual(resultat.savings.percent, 33.33);
});

// Comparaison avec l'idéal 50/30/20, en % et en CHF
test("idéal 50 / 30 / 20 en % et en CHF", () => {
    const resultat = calculerRepartition(6000, 2800, 1200);

    assert.strictEqual(resultat.needs.ideal_percent, 50);
    assert.strictEqual(resultat.needs.ideal_amount, 3000);   // 6000 × 50 ÷ 100
    assert.strictEqual(resultat.wants.ideal_percent, 30);
    assert.strictEqual(resultat.wants.ideal_amount, 1800);
    assert.strictEqual(resultat.savings.ideal_percent, 20);
    assert.strictEqual(resultat.savings.ideal_amount, 1200);
});

// L'épargne est ce qui reste : les trois montants font toujours le revenu net
test("besoins + envies + épargne = revenu net", () => {
    const resultat = calculerRepartition(5432.1, 2000.55, 987.65);
    const somme = resultat.needs.amount + resultat.wants.amount + resultat.savings.amount;

    assert.strictEqual(Math.round(somme * 100) / 100, 5432.1);
});

// Budget exactement à l'idéal
test("budget à l'idéal : 50 / 30 / 20", () => {
    const resultat = calculerRepartition(4000, 2000, 1200);

    assert.strictEqual(resultat.needs.percent, 50);
    assert.strictEqual(resultat.wants.percent, 30);
    assert.strictEqual(resultat.savings.percent, 20);
    assert.strictEqual(resultat.warning, null);
});

// Aucune charge : tout le revenu peut être épargné
test("aucune charge : 100 % d'épargne", () => {
    const resultat = calculerRepartition(6000, 0, 0);

    assert.strictEqual(resultat.needs.percent, 0);
    assert.strictEqual(resultat.wants.percent, 0);
    assert.strictEqual(resultat.savings.amount, 6000);
    assert.strictEqual(resultat.savings.percent, 100);
});

// Pas de message quand l'épargne est positive
test("épargne positive : pas d'alerte", () => {
    const resultat = calculerRepartition(6000, 2800, 1200);
    assert.strictEqual(resultat.warning, null);
});

// Épargne à 0 : on dépense tout, mais on ne dépasse pas → pas d'alerte
test("épargne à 0 : pas d'alerte", () => {
    const resultat = calculerRepartition(4000, 3000, 1000);

    assert.strictEqual(resultat.savings.amount, 0);
    assert.strictEqual(resultat.warning, null);
});

// Dépenses supérieures au revenu : épargne négative et message clair
test("épargne négative : montant négatif et message d'alerte", () => {
    const resultat = calculerRepartition(4000, 3500, 800);

    assert.strictEqual(resultat.savings.amount, -300);
    assert.strictEqual(resultat.savings.percent, -7.5);
    assert.strictEqual(resultat.warning, "Tes dépenses dépassent ton revenu net de 300 CHF par mois");
});

// Besoins et envies ne sont pas inversés
test("les besoins et les envies restent à leur place", () => {
    const resultat = calculerRepartition(10000, 1000, 3000);

    assert.strictEqual(resultat.needs.amount, 1000);
    assert.strictEqual(resultat.wants.amount, 3000);
});
