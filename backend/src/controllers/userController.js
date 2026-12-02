/**
 * Fichier     : backend/src/controllers/userController.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Lecture, modification et suppression du compte connecté.
 */

// TODO : getMe, updateMe, deleteMe

const userModel = require("../models/userModel");

async function getMe(req, res) {
  const utilisateur = await userModel.findById(req.userId);

  if (!utilisateur) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  return res.status(200).json(utilisateur);
}

module.exports = { getMe };
