/**
 * Fichier     : backend/src/routes/budgetRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Note        : Commentaires @openapi (documentation) générés par l'IA (Claude)
 * Description : Route de calcul de la répartition 50/30/20 du budget.
 */

const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const budgetController = require ('../controllers/budgetController');

// Toutes les routes du budget sont protégées
router.use(auth)

// Répartition besoins / envies / épargne comparée à 50/30/20
/**
 * @openapi
 * /budget/repartition:
 *   get:
 *     tags: [Budget]
 *     summary: Comparer mon budget à la règle 50/30/20
 *     responses:
 *       200:
 *         description: Besoins, envies et épargne
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Repartition' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.get('/repartition', budgetController.getRepartition);

module.exports = router;
