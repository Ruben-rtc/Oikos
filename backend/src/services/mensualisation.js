/**
 * Fichier     : backend/src/services/mensualisation.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Description : Calcul du coût mensuel d'une charge selon sa fréquence et du total du mois.
 */

// Arrondir un montant à 2 décimales (27.421 devient 27.42)
function arrondir(valeur) {
    return Math.round(valeur * 100) / 100;
    }

// Coût mensuel d'une charge sans arrondi (l'arrondi se fait a la fin)
function coutMensuel(amount, frequencyMonths) {
    return amount / frequencyMonths;
}

// Résumé des mois : chaque charge avec son coût mensuel, le total et le total par type
function resumeMensuel(charges) {
    let total = 0;
    let totalNeed = 0;
    let totalWant = 0;
    const lignes = [];

    for (const charge of charges) {
        const cout = coutMensuel(charge.amount, charge.frequency_months)

        // les totaux additionnent les coûts NON arrondis
        total = total + cout;
        if (charge.category_type === "need") {
            totalNeed = totalNeed + cout;
        } else {
            totalWant = totalWant + cout;
        }

        // Chaque ligne affiche son coût arrondi
        lignes.push({
            id: charge.id,
            label: charge.label,
            amount: charge.amount,
            frequency_months: charge.frequency_months,
            category_name: charge.category_name,
            category_type: charge.category_type,
            monthly_cost: arrondir(cout)
        });
    }

    // On arrondit les totaux à la fin
    return {
        charges: lignes,
        total: arrondir(total),
        total_need : arrondir(totalNeed),
        total_want : arrondir (totalWant)
    };
}

module.exports = {arrondir, coutMensuel, resumeMensuel};
