/**
 * Fichier     : backend/src/routes/authRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 25.11.2026
 * Description : Routes d'authentification (inscription et connexion), sans token.
 */
// ce fichier branche toutes les routes

const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// TODO : POST /auth/register  -> créer un compte
// TODO : POST /auth/login     -> se connecter, renvoie le token JWT

router.post("/register", authController.register);
router.post("/login", authController.login);
module.exports = router;
