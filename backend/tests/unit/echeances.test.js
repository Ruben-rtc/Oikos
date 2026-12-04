/**
 * Fichier     : backend/tests/unit/echeances.test.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Description : Tests unitaires du calcul des prochaines échéances (US-09) : fins de mois, 29 février.
 *               Lancer avec : npm test (dans backend/)
 */

// Outils de test intégrés à Node (aucune dépendance à installer)
const test = require("node:test");
const assert = require("node:assert");

// Les fonctions à tester
const { ajouterMois, ajouterJours, joursEntre, prochaineEcheance, echeancesAVenir } = require("../../src/services/echeances");

// Fins de mois : le 31 janvier + 1 mois → 28 février (année normale)
test("31 janvier + 1 mois = 28 février", () => {
    assert.strictEqual(ajouterMois("2026-01-31", 1), "2026-02-28");
});

// Année bissextile (2028) : 31 janvier + 1 mois → 29 février
test("31 janvier + 1 mois = 29 février en année bissextile", () => {
    assert.strictEqual(ajouterMois("2028-01-31", 1), "2028-02-29");
});

// Avril n'a que 30 jours : 31 janvier + 3 mois → 30 avril
test("31 janvier + 3 mois = 30 avril", () => {
    assert.strictEqual(ajouterMois("2026-01-31", 3), "2026-04-30");
});

// Changement d'année : 15 novembre + 3 mois → 15 février de l'année suivante
test("15 novembre + 3 mois = 15 février de l'année suivante", () => {
    assert.strictEqual(ajouterMois("2026-11-15", 3), "2027-02-15");
});

// Charge annuelle au 29 février : l'année suivante n'est pas bissextile → 28 février
test("29 février + 12 mois = 28 février", () => {
    assert.strictEqual(ajouterMois("2028-02-29", 12), "2029-02-28");
});

// Après février, on revient au 31 (calcul toujours depuis la date de référence)
test("une charge au 31 revient au 31 en mars", () => {
    // Mensuelle depuis le 31 janvier ; on est le 1er mars → prochaine : 31 mars (pas 28 mars)
    assert.strictEqual(prochaineEcheance("2026-01-31", 1, "2026-03-01"), "2026-03-31");
});

// Une charge au 31 tombe le 30 en avril
test("une charge au 31 tombe le 30 en avril", () => {
    // Mensuelle depuis le 31 janvier ; on est le 5 avril → prochaine : 30 avril
    assert.strictEqual(prochaineEcheance("2026-01-31", 1, "2026-04-05"), "2026-04-30");
});

// Exemple : tous les 3 mois depuis le 10 mars ; on est le 4 décembre → 10 décembre
test("trimestrielle : prochaine échéance le 10 décembre", () => {
    assert.strictEqual(prochaineEcheance("2026-03-10", 3, "2026-12-04"), "2026-12-10");
});

// Échéance aujourd'hui : elle compte (pas encore passée)
test("une échéance aujourd'hui est la prochaine", () => {
    assert.strictEqual(prochaineEcheance("2026-11-04", 1, "2026-12-04"), "2026-12-04");
});

// Date de référence dans le futur : la prochaine échéance est la date de référence elle-même
test("date de référence future", () => {
    assert.strictEqual(prochaineEcheance("2027-03-01", 3, "2026-12-04"), "2027-03-01");
});

// Ajouter des jours en changeant d'année, et compter les jours entre deux dates
test("4 décembre + 30 jours = 3 janvier, soit 30 jours d'écart", () => {
    assert.strictEqual(ajouterJours("2026-12-04", 30), "2027-01-03");
    assert.strictEqual(joursEntre("2026-12-04", "2027-01-03"), 30);
});

// Liste triée par date, total des montants, charges trop lointaines exclues
test("échéances dans les 30 jours, triées, avec le total", () => {
    const charges = [
        { id: 1, label: "Loyer", amount: 1500, frequency_months: 1, reference_date: "2026-01-20" },      // → 20.12
        { id: 2, label: "Abonnement", amount: 240, frequency_months: 3, reference_date: "2026-03-10" },  // → 10.12
        { id: 3, label: "Assurance", amount: 335, frequency_months: 12, reference_date: "2026-03-01" },  // → 01.03.2027, trop loin
    ];
    const resultat = echeancesAVenir(charges, 30, "2026-12-04");

    assert.strictEqual(resultat.from, "2026-12-04");
    assert.strictEqual(resultat.to, "2027-01-03");
    assert.strictEqual(resultat.charges.length, 2);                   // l'assurance est exclue
    assert.strictEqual(resultat.charges[0].label, "Abonnement");      // la plus proche en premier
    assert.strictEqual(resultat.charges[0].next_due_date, "2026-12-10");
    assert.strictEqual(resultat.charges[0].days_left, 6);             // du 04.12 au 10.12
    assert.strictEqual(resultat.charges[1].label, "Loyer");
    assert.strictEqual(resultat.total, 1740);                         // 240 + 1500 (vrais montants)
});

// La limite est incluse : une échéance pile au dernier jour compte
test("une échéance le dernier jour de la période est comprise", () => {
    const charges = [
        { id: 1, label: "Limite", amount: 50, frequency_months: 1, reference_date: "2026-11-03" },  // → 03.01.2027
    ];
    const resultat = echeancesAVenir(charges, 30, "2026-12-04");
    assert.strictEqual(resultat.charges.length, 1);
    assert.strictEqual(resultat.charges[0].days_left, 30);
});

// Aucune charge → liste vide et total 0
test("liste vide : total 0", () => {
    const resultat = echeancesAVenir([], 30, "2026-12-04");
    assert.strictEqual(resultat.charges.length, 0);
    assert.strictEqual(resultat.total, 0);
});
