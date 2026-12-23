/**
 * Fichier     : frontend/src/utils/dates.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Calculs de dates au format texte AAAA-MM-JJ, avec les mêmes règles que backend/src/services/echeances.js
 *               (fins de mois, 29 février). Servent au graphique des sorties par mois et au mode démo.
 */

// Mettre une date au format texte AAAA-MM-JJ (2026, 3, 5 → "2026-03-05")
export function enTexte(annee, mois, jour) {
  return annee + "-" + String(mois).padStart(2, "0") + "-" + String(jour).padStart(2, "0");
}

// Date du jour au format AAAA-MM-JJ (heure locale)
export function aujourdhui() {
  const d = new Date();
  return enTexte(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

// Ajouter des mois sans déborder : "2026-01-31" + 1 mois → "2026-02-28"
export function ajouterMois(dateTexte, nbMois) {
  const [annee, mois, jour] = dateTexte.split("-").map(Number);
  const total = mois - 1 + nbMois;
  const nouvelleAnnee = annee + Math.floor(total / 12);
  const nouveauMois = (((total % 12) + 12) % 12) + 1;
  // Dernier jour du mois visé : le « jour 0 » du mois suivant
  const dernierJour = new Date(Date.UTC(nouvelleAnnee, nouveauMois, 0)).getUTCDate();
  return enTexte(nouvelleAnnee, nouveauMois, Math.min(jour, dernierJour));
}

// Ajouter des jours ("2026-12-04" + 30 → "2027-01-03")
export function ajouterJours(dateTexte, nbJours) {
  const [annee, mois, jour] = dateTexte.split("-").map(Number);
  return new Date(Date.UTC(annee, mois - 1, jour + nbJours)).toISOString().slice(0, 10);
}

// Nombre de jours entre deux dates
export function joursEntre(debut, fin) {
  return Math.round((Date.parse(fin) - Date.parse(debut)) / 86400000);
}

// Prochaine échéance : référence + n × fréquence, jusqu'à tomber aujourd'hui ou plus tard
export function prochaineEcheance(referenceDate, frequencyMonths, ajd = aujourdhui()) {
  let n = 0;
  let echeance = referenceDate;
  while (echeance < ajd) {
    n = n + 1;
    echeance = ajouterMois(referenceDate, n * frequencyMonths);
  }
  return echeance;
}

/**
 * Sorties réelles des 12 prochains mois, mois par mois (graphique « le vrai coût d'un mois »).
 * Pour chaque charge, on liste ses échéances (référence + n × fréquence) qui tombent dans chaque mois.
 * Renvoie [{ annee, mois, total, besoins, envies }] (12 éléments, à partir du mois en cours).
 */
export function sortiesParMois(charges, ajd = aujourdhui()) {
  const [annee, mois] = ajd.split("-").map(Number);
  const debut = enTexte(annee, mois, 1);
  const fin = ajouterMois(debut, 12); // exclu

  const mois12 = [];
  for (let i = 0; i < 12; i++) {
    const premier = ajouterMois(debut, i);
    const [a, m] = premier.split("-").map(Number);
    mois12.push({ annee: a, mois: m, total: 0, besoins: 0, envies: 0 });
  }

  for (const charge of charges) {
    const reference = String(charge.reference_date).slice(0, 10);
    let n = 0;
    let echeance = reference;
    // On avance jusqu'à la fin de la période (exclue)
    while (echeance < fin) {
      if (echeance >= debut) {
        const [a, m] = echeance.split("-").map(Number);
        const index = (a - mois12[0].annee) * 12 + (m - mois12[0].mois);
        mois12[index].total += Number(charge.amount);
        mois12[index][charge.category_type === "need" ? "besoins" : "envies"] += Number(charge.amount);
      }
      n = n + 1;
      echeance = ajouterMois(reference, n * charge.frequency_months);
    }
  }
  return mois12;
}
