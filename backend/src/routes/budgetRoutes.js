/**
 * Fichier     : backend/src/routes/budgetRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Route de calcul de la répartition 50/30/20 du budget.
 */

const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const budgetController = require ('../controllers/budgetController');

// Toutes les routes du budget sont protégées
router.use(auth)

// Répartition besoins / envies / épargne comparée à 50/30/20
router.get('/repartition', budgetController.getRepartition);

module.exports = router;
