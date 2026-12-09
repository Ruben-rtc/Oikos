/**
 * Fichier     : backend/src/services/repartition.js
 * Auteur      : Ruben ten Cate
 * Date        : 09.12.2026
 * Description : Calcul de la répartition besoins / envies / épargne comparée à l'idéal 50/30/20.
 */

// Réutiliser l'arrondi de mensualisation
const { arrondir } = require("./mensualisation")

// Idéal de la règle 50/30/20 (en % du revenu net)
const IDEAL = { needs: 50, wants: 30, savings: 20 };

// Une part du budget : son montant, son % du revenu net, et l'idéal (en % et en CHF)
function part(montant, revenuNet, idealPourcent) {
    return {
        amount: arrondir(montant),
        percent: arrondir(montant / revenuNet* 100),
        ideal_percent: idealPourcent,
        ideal_amount: arrondir(revenuNet * idealPourcent/ 100 )
    };
}

// Répartition besoins / envies / épargne du revenu net mensuel
function calculerRepartition(revenuNet, totalNeed, totalWant) {
    // L'épargne est ce qui reste après les besoins et les envies
    const epargne = revenuNet - totalNeed - totalWant;

    // Si les dépenses dépassent le revenu, on prévient avec un message clair
    let warning = null
    if (epargne < 0) {
        warning = "Tes dépenses dépassent ton revenu net de " + arrondir(-epargne) + " CHF par mois";
    }

    return {
        monthly_net_income: revenuNet,
        needs: part(totalNeed, revenuNet, IDEAL.needs),
        wants: part(totalWant, revenuNet, IDEAL.wants),
        savings: part(epargne, revenuNet, IDEAL.savings),
        warning: warning,
    };
}

module.exports = { calculerRepartition};
