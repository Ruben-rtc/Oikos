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

// TODO : DELETE /users/me

// GET : Route pour récupérer les informations de l'utilisateur connecté
router.get('/me', auth, userController.getMe);

// PUT : Route pour mettre à jour les informations de l'utilisateur connecté
router.put('/me', auth, userController.updateMe);

module.exports = router;
