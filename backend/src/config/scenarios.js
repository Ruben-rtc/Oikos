/**
 * Fichier     : backend/src/config/scenarios.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Constantes de la projection (US-12) : 3 scénarios de rendement, 3 placements et règles des banques suisses.
 */

// Les scénarios ne sont pas une entité : ce sont des constantes fixées dans le code.
// Rendement annuel de l'épargne, capitalisé une fois par an.
const SCENARIOS = {
  prudent: 0.01,
  realiste: 0.03,
  favorable: 0.05,
};

// HORS PÉRIMÈTRE, généré par l'IA (Claude) : les placements ne sont pas dans le cahier des charges.
// Où l'épargne est placée : rendement annuel le plus bas et le plus haut.
// Ce sont des hypothèses : le rendement d'une obligation ou d'une action n'est jamais garanti.
const PLACEMENTS = {
  compte: { min: 0, max: 0 }, // compte bancaire
  obligations: { min: 0.03, max: 0.05 },
  actions: { min: 0.06, max: 0.12 },
};

// Règles de financement usuelles en Suisse (sources : UBS et PostFinance, « capacité financière »)
const REGLES = {
  partFondsPropres: 0.2, // fonds propres : au moins 20 % du prix
  partRevenuMax: 1 / 3, // charges théoriques : au plus un tiers du revenu brut
  tauxTheorique: 0.05, // intérêt théorique de l'hypothèque (plus haut que le taux du marché)
  tauxEntretien: 0.01, // entretien et frais : 1 % du prix par an
  partPremierRang: 2 / 3, // la dette au-dessus de 2/3 du prix doit être remboursée…
  dureeAmortissement: 15, // … en 15 ans
};

const DUREE_MAX = 30; // on projette sur 30 ans au maximum
const AGE_RETRAITE = 65; // les banques revérifient le financement à la retraite

module.exports = { SCENARIOS, PLACEMENTS, REGLES, DUREE_MAX, AGE_RETRAITE };
