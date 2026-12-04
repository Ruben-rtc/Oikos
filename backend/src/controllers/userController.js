/**
 * Fichier     : backend/src/controllers/userController.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Lecture, modification et suppression du compte connecté.
 */

// TODO : getMe, updateMe, deleteMe

const userModel = require("../models/userModel");

const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function getMe(req, res) {
  const utilisateur = await userModel.findById(req.userId);

  if (!utilisateur) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  return res.status(200).json(utilisateur);
}

// Renvoie true si le revenu est rempli mais n'est pas un nombre positif
function revenuInvalide(valeur) {
  if (valeur === undefined || valeur === null) {
    return false;
  }
  return typeof valeur !== "number" || valeur < 0;
}

async function updateMe(req, res) {
  const {
    firstname,
    lastname,
    email,
    birthdate,
    monthly_net_income,
    annual_gross_income,
  } = req.body;

  // 1. Champs obligatoires (400)
  if (!firstname || !lastname || !email || !birthdate) {
    return res.status(400).json({ message: "Champs obligatoires manquants" });
  }

  // 2. E-mail invalide, date invalide (400) : copie tes tests de register

  if (!formatEmail.test(email)) {
    return res.status(400).json({ message: "E-mail invalide" });
  }

  if (isNaN(Date.parse(birthdate))) {
    return res.status(400).json({ message: "Date de naissance invalide" });
  }

  if (new Date(birthdate).toISOString().slice(0, 10) !== birthdate) {
    // toISOString transforme la date en format ISO 8601 (YYYY-MM-DDTHH:mm:ss.sssZ), on prend les 10 premiers caractères pour obtenir YYYY-MM-DD
    return res.status(400).json({ message: "Date de naissance invalide" });
  }

  // 3. Date dans le futur (400)
  if (new Date(birthdate) > new Date()) {
    return res.status(400).json({ message: "Date de naissance non valide" });
  }

  // 4. Revenus (400)
  if (
    revenuInvalide(monthly_net_income) ||
    revenuInvalide(annual_gross_income)
  ) {
    return res.status(400).json({ message: "Revenus non valides" });
  }

  // 5. E-mail déjà pris par un AUTRE compte (409)
  const existant = await userModel.findByEmail(email);
  if (existant && existant.id !== req.userId) {
    return res.status(409).json({ message: "L'email est déjà utilisé" });
  }

  // 6. Modification (404 si l'utilisateur n'existe plus)
  const modifie = await userModel.update(
    req.userId,
    firstname,
    lastname,
    email,
    birthdate,
    monthly_net_income,
    annual_gross_income,
  );
  if (!modifie) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  // 7. Renvoyer le profil à jour (200)
  const utilisateur = await userModel.findById(req.userId);
  return res.status(200).json(utilisateur);
}

// 7. Supprimer le compte de l'utilisateur connecté
async function deleteMe(req, res) {
  const supprime = await userModel.remove(req.userId);
  if (!supprime) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }
  return res.status(204).send();
}

module.exports = { getMe, updateMe, deleteMe };
