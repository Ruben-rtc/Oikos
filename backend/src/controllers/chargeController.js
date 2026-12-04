/**
 * Fichier     : backend/src/controllers/chargeController.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Description : CRUD des charges et appel des calculs mensuel / échéances.
 */

// Constantes
const chargeModel = require("../models/chargeModel");
const categoryModel = require("../models/categoryModel");
const { resumeMensuel } = require("../services/mensualisation");
const { echeancesAVenir, aujourdhui } = require("../services/echeances");

// Fréquences autorisées (en mois), comme la contrainte CheckExpenseFrequency
const FREQUENCES_AUTORISEES = [1, 3, 6, 12];

// Créer une charge pour l'utilisateur connecté
async function create(req, res) {
  const { label, amount, frequency_months, reference_date, category_id } =
    req.body;

  // 1. Champs obligatoires (400)
  if (
    !label ||
    !amount ||
    !frequency_months ||
    !reference_date ||
    !category_id
  ) {
    return res.status(400).json({ message: "Champs obligatoires manquants" });
  }

  // 2. Libellé trop long : la colonne est un varchar(50) (400)
  if (label.length > 50) {
    return res
      .status(400)
      .json({ message: "Libellé trop long (max 50 caractères)" });
  }

  // 3. Montant : un nombre plus grand que 0, et au plus 99999999.99, le maximum d'un decimal(10,2) (400)
  if (typeof amount !== "number" || amount <= 0 || amount > 99999999.99) {
    return res
      .status(400)
      .json({ message: "Montant invalide (nombre positif, max 99999999.99)" });
  }

  // 4. Fréquence : 1, 3, 6 ou 12 mois (400)
  if (!FREQUENCES_AUTORISEES.includes(frequency_months)) {
    return res
      .status(400)
      .json({ message: "Fréquence invalide (doit être 1, 3, 6 ou 12 mois)" });
  }

  // 5. Date de référence : doit être une date (400)
  if (isNaN(Date.parse(reference_date))) {
    return res
      .status(400)
      .json({ message: "Date de référence invalide (format : AAAA-MM-JJ)" });
  }

  // 6. Date de référence : doit exister et être au format AAAA-MM-JJ (refuse le 30 février) (400)
  if (new Date(reference_date).toISOString().slice(0, 10) !== reference_date) {
    return res
      .status(400)
      .json({ message: "Date de référence invalide (format : AAAA-MM-JJ)" });
  }

  // 7. La catégorie existe et m'appartient (404)
  const categorie = await categoryModel.findById(category_id, req.userId);
  if (!categorie) {
    return res.status(404).json({ message: "Catégorie introuvable" });
  }

  // 8. Créer la charge (201), ou 409 si MySQL refuse un doublon (index UniqueExpense)
  try {
    const id = await chargeModel.create(
      label,
      amount,
      frequency_months,
      reference_date,
      category_id,
    );
    return res
      .status(201)
      .json({
        id,
        label,
        amount,
        frequency_months,
        reference_date,
        category_id,
      });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Charge déjà existante" });
    }
    throw error; // Autre erreur : on la relance pour qu'Express réponde 500
  }
}

// Lister toutes les charges de l'utilisateur connecté
async function getAll(req, res) {
  const charges = await chargeModel.findAllByUser(req.userId);
  return res.status(200).json(charges);
}

// Afficher une charge de l'utilisateur connecté
async function getById(req, res) {
  const { id } = req.params;
  const charge = await chargeModel.findById(id, req.userId);

  if (!charge) {
    return res.status(404).json({ message: "Charge introuvable" });
  }

  return res.status(200).json(charge);
}

// Modifier une charge de l'utilisateur connecté
async function update(req, res) {
  const { id } = req.params;
  const { label, amount, frequency_months, reference_date, category_id } =
    req.body;

  // 1 à 6. Mêmes vérifications que create (400)
  if (
    !label ||
    !amount ||
    !frequency_months ||
    !reference_date ||
    !category_id
  ) {
    return res.status(400).json({ message: "Champs obligatoires manquants" });
  }

  // 2. Libellé trop long : la colonne est un varchar(50) (400)
  if (label.length > 50) {
    return res
      .status(400)
      .json({ message: "Libellé trop long (max 50 caractères)" });
  }

  // 3. Montant : un nombre plus grand que 0, et au plus 99999999.99, le maximum d'un decimal(10,2) (400)
  if (typeof amount !== "number" || amount <= 0 || amount > 99999999.99) {
    return res
      .status(400)
      .json({ message: "Montant invalide (nombre positif, max 99999999.99)" });
  }
  // 4. Fréquence : 1, 3, 6 ou 12 mois (400)
  if (!FREQUENCES_AUTORISEES.includes(frequency_months)) {
    return res
      .status(400)
      .json({ message: "Fréquence invalide (doit être 1, 3, 6 ou 12 mois)" });
  }

  // 5. Date de référence : doit être une date (400)
  if (isNaN(Date.parse(reference_date))) {
    return res
      .status(400)
      .json({ message: "Date de référence invalide (format : AAAA-MM-JJ)" });
  }

  // 6. Date de référence : doit exister et être au format AAAA-MM-JJ (refuse le 30 février) (400)
  if (new Date(reference_date).toISOString().slice(0, 10) !== reference_date) {
    return res
      .status(400)
      .json({ message: "Date de référence invalide (format : AAAA-MM-JJ)" });
  }

  // 7. La NOUVELLE catégorie m'appartient (404) : empêche de déplacer la charge chez un autre utilisateur
  const categorie = await categoryModel.findById(category_id, req.userId);
  if (!categorie) {
    return res.status(404).json({ message: "Catégorie introuvable" });
  }

  // 8. La charge existe et m'appartient (404)
  const charge = await chargeModel.findById(id, req.userId);
  if (!charge) {
    return res.status(404).json({ message: "Charge introuvable" });
  }

  // 9. Modifier la charge (200), ou 409 si MySQL refuse un doublon (index UniqueExpense)
  try {
    await chargeModel.update(
      id,
      label,
      amount,
      frequency_months,
      reference_date,
      category_id,
      req.userId,
    );
    return res
      .status(200)
      .json({
        id: charge.id,
        label,
        amount,
        frequency_months,
        reference_date,
        category_id,
      });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Charge déjà existante" });
    }
    throw error; // Autre erreur : on la relance pour qu'Express réponde 500
  }
}

// Supprimer une charge de l'utilisateur connecté
async function remove(req, res) {
  const { id } = req.params;

  // 1. La charge existe et m'appartient (404)
  const charge = await chargeModel.findById(id, req.userId);
  if (!charge) {
    return res.status(404).json({ message: "Charge introuvable" });
  }

  // 2. Supprimer la charge (200)
  await chargeModel.remove(id, req.userId);
  return res.status(200).json({ message: "Charge supprimée" });
}

//** Controller des coûts mensuels des charges */

// Coût mensuel de chaque charge et totaux du mois
async function getMensuel(req, res) {
  const charges = await chargeModel.findAllByUser(req.userId);
  return res.status(200).json(resumeMensuel(charges));
}

//** Controller des échéances des charges */

// Factures dont l'échéance tombe dans N prochains jours (30 par défaut)
async function getEcheances(req, res) {
  // sans ?jours=..., on prend 30 par défaut
  let jours = 30;
  if (req.query.jours !== undefined) {
    jours = Number(req.query.jours);
  }

  // 400 si jours n'est pas un nombre entier, s'il est négatif ou s'il dépasse 365
  if (!Number.isInteger(jours) || jours < 0 || jours > 365) {
    return res
      .status(400)
      .json({
        message: "Le nombre de jours doit être un entier entre 0 et 365",
      });
  }

  // Toutes les charges de l'utilisateur
  const charges = await chargeModel.findAllByUser(req.userId);
  return res.status(200).json(echeancesAVenir(charges, jours, aujourdhui()));
}

// Exports
module.exports = {
  create,
  getAll,
  getById,
  update,
  remove,
  getMensuel,
  getEcheances,
};
