/**
 * Fichier     : backend/tests/unit/mensualisation.test.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Description : Tests unitaires du calcul du coût mensuel des charges (US-08).
 *               Lancer avec : npm test (dans backend/)
 */

// Outils de test intégrés à Node (aucune dépendance à installer)
const test = require("node:test");
const assert = require("node:assert");

// Les fonctions à tester
const { arrondir, coutMensuel, resumeMensuel } = require("../../src/services/mensualisation");

// Exemple des critères d'acceptation : 240 tous les 3 mois → 80 par mois
test("240 tous les 3 mois coûte 80 par mois", () => {
    assert.strictEqual(coutMensuel(240, 3), 80);
});

// 600 tous les 6 mois → 100 par mois
test("600 tous les 6 mois coûte 100 par mois", () => {
    assert.strictEqual(coutMensuel(600, 6), 100);
});

// 335 par an → 27.9166… → arrondi à 27.92
test("335 par an coûte 27.92 par mois", () => {
    assert.strictEqual(arrondir(coutMensuel(335, 12)), 27.92);
});

// Aucune charge → tous les totaux à 0
test("liste vide : total 0", () => {
    const resultat = resumeMensuel([]);
    assert.strictEqual(resultat.total, 0);
    assert.strictEqual(resultat.total_need, 0);
    assert.strictEqual(resultat.total_want, 0);
    assert.strictEqual(resultat.charges.length, 0);
});

// 3 charges de 100 par an : 3 × 8.333… = 25 (on arrondit APRÈS la somme)
// Si on arrondissait chaque ligne avant d'additionner : 3 × 8.33 = 24.99 (faux)
test("le total est arrondi après la somme", () => {
    const charge = { amount: 100, frequency_months: 12, category_type: "need" };
    const resultat = resumeMensuel([charge, charge, charge]);
    assert.strictEqual(resultat.total, 25);
});

// Totaux par type : need 1500/1 et want 240/3
test("totaux need et want", () => {
    const charges = [
        { amount: 1500, frequency_months: 1, category_type: "need" },
        { amount: 240, frequency_months: 3, category_type: "want" },
    ];
    const resultat = resumeMensuel(charges);
    assert.strictEqual(resultat.total_need, 1500);
    assert.strictEqual(resultat.total_want, 80);
    assert.strictEqual(resultat.total, 1580);
});

// Chaque ligne garde ses informations et reçoit son coût mensuel arrondi
test("chaque charge a son monthly_cost arrondi", () => {
    const charges = [
        { id: 1, label: "Assurance", amount: 335, frequency_months: 12, category_name: "Logement", category_type: "need" },
    ];
    const resultat = resumeMensuel(charges);
    assert.strictEqual(resultat.charges[0].label, "Assurance");
    assert.strictEqual(resultat.charges[0].monthly_cost, 27.92);
});
