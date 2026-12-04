/**
 * Fichier     : backend/src/services/echeances.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Calcul des factures dont l'échéance tombe dans les N prochains jours.
 */

// La fonction arrondir dans le fichier mensualisation
const { arrondir } = require("./mensualisation");

// Mettre une date au format texte AAAA-MM-JJ (2026, 3, 5 → "2026-03-05")
function enTexte(annee, mois, jour) {
  return (
    annee +
    "-" +
    String(mois).padStart(2, "0") +
    "-" +
    String(jour).padStart(2, "0")
  );
}

// Date du jour au format AAAA-MM-JJ (heure suisse)
function aujourdhui() {
    const d = new Date();
    // getMonth() compte de 0 (janvier) à 11 (décembre) (d.getMonth donne 0 pour janvier, on veut 1)
    return enTexte(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

// Ajouter des mois à une date, sans déborder sur le mois suivant
// "2026-01-31" + 1 mois → "2026-02-28" (et pas le 3 mars)
function ajouterMois(dateTexte, nbMois) {
  // "2026-01-31" → annee = 2026, mois = 1, jour = 31
  const [annee, mois, jour] = dateTexte.split("-").map(Number);

  // Compter les mois depuis janvier (0 = janvier), puis ajouter
  const total = mois - 1 + nbMois;
  const nouvelleAnnee = annee + Math.floor(total / 12);
  const nouveauMois = (total % 12) + 1;

  // Dernier jour du mois visé (28, 29, 30 ou 31) : le « jour 0 » du mois suivant
  const dernierJour = new Date(
    Date.UTC(nouvelleAnnee, nouveauMois, 0),
  ).getUTCDate();

  // On garde le plus PETIT des deux : le 31 devient le 30 ou le 28 si le mois est plus court
  return enTexte(nouvelleAnnee, nouveauMois, Math.min(dernierJour, jour));
}

// Ajouter des jours à une date ("2026-12-04" + 30 → "2027-01-03")
function ajouterJours(dateTexte, nbJours) {
  const [annee, mois, jour] = dateTexte.split("-").map(Number);
  return new Date(Date.UTC(annee, mois - 1, jour + nbJours))
    .toISOString()
    .slice(0, 10);
}

// Nombre de jours entre deux dates (86400000 millisecondes = 1 jour)
function joursEntre(debut, fin) {
  return Math.round((Date.parse(fin) - Date.parse(debut)) / 86400000);
}

// Prochaine échéance : référence + n × fréquence, jusqu'à tomber aujourd'hui ou plus tard
function prochaineEcheance(referenceDate, frequencyMonths, ajd) {
  let n = 0;
  let echeance = referenceDate;

  // Tant que l'échéance est dans le passé, on avance d'une fréquence
  while (echeance < ajd) {
    n = n + 1;
    // Toujours depuis la date de RÉFÉRENCE (voir le piège des fins de mois)
    echeance = ajouterMois(referenceDate, n * frequencyMonths);
  }
  return echeance;
}

// Charges dont la prochaine échéance tombe dans les N prochains jours, triées par date, avec le total
function echeancesAVenir(charges, jours, ajd) {
  const limite = ajouterJours(ajd, jours);
  let total = 0;
  const lignes = [];

  for (const charge of charges) {
    const echeance = prochaineEcheance(
      charge.reference_date,
      charge.frequency_months,
      ajd,
    );

    // On garde seulement les échéances jusqu'à la limite (incluse)
    if (echeance <= limite) {
      // Le total additionne les VRAIS montants à payer (pas le coût mensuel)
      total = total + charge.amount;
      lignes.push({
        id: charge.id,
        label: charge.label,
        amount: charge.amount,
        frequency_months: charge.frequency_months,
        category_name: charge.category_name,
        category_type: charge.category_type,
        next_due_date: echeance,
        days_left: joursEntre(ajd, echeance),
      });
    }
  }

  // Trier par date, la plus proche en premier
  lignes.sort((a, b) => a.next_due_date.localeCompare(b.next_due_date));

  return { from: ajd, to: limite, charges: lignes, total: arrondir(total) };
}

module.exports = {
  ajouterMois,
  ajouterJours,
  joursEntre,
  prochaineEcheance,
  echeancesAVenir,
  aujourdhui,
};
