/**
 * Fichier     : backend/src/routes/userRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Routes du compte de l'utilisateur connecté (protégées par JWT).
 */

const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const userController = require('../controllers/userController');

// TODO : protéger toutes les routes avec le middleware auth

// TODO : PUT    /users/me
// TODO : DELETE /users/me

// Route pour récupérer les informations de l'utilisateur connecté
router.get('/me', auth, userController.getMe);

module.exports = router;
