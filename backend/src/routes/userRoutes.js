/**
 * Fichier     : backend/src/routes/userRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Routes du compte de l'utilisateur connecté (protégées par JWT).
 */

const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const userController = require("../controllers/userController");

// GET : Route pour récupérer les informations de l'utilisateur connecté
router.get("/me", auth, userController.getMe);

// PUT : Route pour mettre à jour les informations de l'utilisateur connecté
router.put("/me", auth, userController.updateMe);

// DELETE : Route pour supprimer le compte de l'utilisateur connecté
router.delete("/me", auth, userController.deleteMe);

module.exports = router;
