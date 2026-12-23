/**
 * Fichier     : backend/src/controllers/objectifController.js
 * Auteur      : Ruben ten Cate
 * Date        : 23.12.2026
 * Description : CRUD des objectifs et appel de la projection.
 */

const objectifModel = require("../models/objectifModel");
const userModel = require("../models/userModel");
const { projeterObjectif } = require("../services/projection");
const chargeModel = require("../models/chargeModel");
const { resumeMensuel, arrondir } = require("../services/mensualisation");
const { calculerRepartition } = require("../services/repartition");

// Plus grand montant possible pour une colonne decimal(10,2).
const MONTANT_MAX = 99999999.99;

// Un montant est invalide s'il n'est pas un nombre, s'il est négatif ou trop grand
function montantInvalide(valeur) {
  return typeof valeur !== "number" || valeur < 0 || valeur > MONTANT_MAX;
}

// Vérifications communes à POST et PUT : renvoie le message d'erreur, ou null si tout est valide
function erreurObjectif(
  label,
  price,
  current_savings,
  monthly_savings,
  is_main,
) {
  // Pour les nombres, on teste « === undefined » et pas « ! » : !0 est vrai,
  // et 0 CHF d'épargne actuelle est une valeur VALIDE (on commence à zéro)
  if (
    !label ||
    price === undefined ||
    current_savings === undefined ||
    monthly_savings === undefined
  ) {
    return "Champs manquants";
  }
  if (label.length > 50) {
    return "Le libellé ne doit pas dépasser 50 caractères";
  }
  // Le prix doit être STRICTEMENT positif (un objectif à 0 CHF n'a pas de sens)
  if (montantInvalide(price) || price === 0) {
    return "Le prix doit être un nombre positif";
  }
  if (montantInvalide(current_savings) || montantInvalide(monthly_savings)) {
    return "Les épargnes doivent être des nombres positifs ou nuls";
  }
  // is_main est facultatif ; s'il est donné, il doit valoir true ou false
  if (is_main !== undefined && typeof is_main !== "boolean") {
    return "is_main doit valoir true ou false";
  }
  return null;
}

// Lister mes objectifs + alerte si leurs épargnes mensuelles dépassent ma capacité d'épargne
async function getAll(req, res) {
  const objectifs = await objectifModel.findAllByUser(req.userId);

  // Somme des épargnes mensuelles de tous mes objectifs
  let totalMensuel = 0;
  for (const objectif of objectifs) {
    totalMensuel = totalMensuel + objectif.monthly_savings;
  }

  // Capacité d'épargne = ce qui reste chaque mois (l'épargne de l'US-10)
  // Sans revenu net, on ne peut pas la calculer : on n'affiche pas d'alerte (sans bloquer)
  let capacite = null;
  let warning = null;
  const user = await userModel.findById(req.userId);
  if (user.monthly_net_income) {
    const charges = await chargeModel.findAllByUser(req.userId);
    const resume = resumeMensuel(charges);
    capacite = calculerRepartition(
      user.monthly_net_income,
      resume.total_need,
      resume.total_want,
    ).savings.amount;

    if (totalMensuel > capacite) {
      warning =
        "Tes objectifs demandent " +
        arrondir(totalMensuel) +
        " CHF par mois, soit " +
        arrondir(totalMensuel - capacite) +
        " CHF de plus que ta capacité d'épargne (" +
        capacite +
        " CHF)";
    }
  }

  return res.status(200).json({
    goals: objectifs,
    total_monthly_savings: arrondir(totalMensuel),
    savings_capacity: capacite,
    warning: warning,
  });
}

// Afficher un de mes objectifs
async function getById(req, res) {
  const objectif = await objectifModel.findById(req.params.id, req.userId);
  if (!objectif) {
    return res.status(404).json({ message: "Objectif introuvable" });
  }
  return res.status(200).json(objectif);
}

// Créer un objectif
async function create(req, res) {
  const { label, price, current_savings, monthly_savings, is_main } = req.body;

  // 1. Validation (400)
  const message = erreurObjectif(
    label,
    price,
    current_savings,
    monthly_savings,
    is_main,
  );
  if (message) {
    return res.status(400).json({ message: message });
  }

  // 2. Libellé déjà utilisé par un de MES objectifs (409)
  const doublon = await objectifModel.findByLabel(label, req.userId);
  if (doublon) {
    return res.status(409).json({ message: "Objectif déjà existant" });
  }

  // 3. Un seul principal : si celui-ci l'est, on retire la marque des autres AVANT de créer
  const principal = is_main === true; // sans is_main → false
  if (principal) {
    await objectifModel.retirerPrincipal(req.userId);
  }

  // 4. Créer, puis renvoyer l'objectif complet (201)
  const id = await objectifModel.create(
    label,
    price,
    current_savings,
    monthly_savings,
    principal,
    req.userId,
  );
  return res.status(201).json(await objectifModel.findById(id, req.userId));
}

// Modifier un de mes objectifs
async function update(req, res) {
  const { id } = req.params;
  const { label, price, current_savings, monthly_savings, is_main } = req.body;

  // 1. Validation (400) : même fonction que pour create
  const message = erreurObjectif(
    label,
    price,
    current_savings,
    monthly_savings,
    is_main,
  );
  if (message) {
    return res.status(400).json({ message: message });
  }

  // 2. L'objectif doit être à moi (404)
  const objectif = await objectifModel.findById(id, req.userId);
  if (!objectif) {
    return res.status(404).json({ message: "Objectif introuvable" });
  }

  // 3. Le libellé ne doit pas être celui d'un AUTRE de mes objectifs (409)
  //    (garder son propre libellé est permis : comme pour les catégories)
  const doublon = await objectifModel.findByLabel(label, req.userId);
  if (doublon && doublon.id !== parseInt(id)) {
    return res.status(409).json({ message: "Objectif déjà existant" });
  }

  // 4. Un seul principal
  const principal = is_main === true;
  if (principal) {
    await objectifModel.retirerPrincipal(req.userId);
  }

  // 5. Modifier, puis renvoyer l'objectif à jour (200)
  await objectifModel.update(
    id,
    label,
    price,
    current_savings,
    monthly_savings,
    principal,
    req.userId,
  );
  return res.status(200).json(await objectifModel.findById(id, req.userId));
}

// Supprimer un de mes objectifs
async function remove(req, res) {
  const supprime = await objectifModel.remove(req.params.id, req.userId);
  if (!supprime) {
    return res.status(404).json({ message: "Objectif introuvable" });
  }
  return res.status(200).json({ message: "Objectif supprimé" });
}

// Projeter un de mes objectifs : année d'achat possible selon 3 scénarios et 3 placements (US-12)
// Écrit avec l'IA (Claude) ; les placements sont hors périmètre
async function getProjection(req, res) {
  const objectif = await objectifModel.findById(req.params.id, req.userId);
  if (!objectif) {
    return res.status(404).json({ message: "Objectif introuvable" });
  }

  // Le profil donne le revenu brut (règle du tiers) et la date de naissance (âge)
  const user = await userModel.findById(req.userId);
  const anneeEnCours = new Date().getFullYear();
  return res.status(200).json(projeterObjectif(objectif, user, anneeEnCours));
}

module.exports = { getAll, getById, create, update, remove, getProjection };
