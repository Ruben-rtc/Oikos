/**
 * Fichier     : backend/src/routes/objectifRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 23.12.2026
 * Note        : Commentaires @openapi (documentation) générés par l'IA (Claude)
 * Description : Routes CRUD des objectifs et route de projection.
 */

const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const objectifController = require("../controllers/objectifController");

// Toutes les routes des objectifs sont protégées
router.use(auth);

// Lister mes objectifs (le principal en premier) + alerte de capacité d'épargne
/**
 * @openapi
 * /objectifs:
 *   get:
 *     tags: [Objectifs]
 *     summary: Lister mes objectifs, le principal en premier
 *     responses:
 *       200:
 *         description: Objectifs et alerte de capacité d'épargne
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Objectifs' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 */
router.get("/", objectifController.getAll);

// Projection de l'achat en 3 scénarios (US-12)
/**
 * @openapi
 * /objectifs/{id}/projection:
 *   get:
 *     tags: [Objectifs]
 *     summary: Projeter l'année d'achat possible
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Projection par scénario et par placement
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Projection' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.get("/:id/projection", objectifController.getProjection);

// Afficher un de mes objectifs
/**
 * @openapi
 * /objectifs/{id}:
 *   get:
 *     tags: [Objectifs]
 *     summary: Afficher un objectif
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: L'objectif
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Objectif' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.get("/:id", objectifController.getById);

// Créer un objectif
/**
 * @openapi
 * /objectifs:
 *   post:
 *     tags: [Objectifs]
 *     summary: Créer un objectif
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ObjectifSaisi' }
 *     responses:
 *       201:
 *         description: Objectif créé
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Objectif' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.post("/", objectifController.create);

// Modifier un de mes objectifs
/**
 * @openapi
 * /objectifs/{id}:
 *   put:
 *     tags: [Objectifs]
 *     summary: Modifier un objectif
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ObjectifSaisi' }
 *     responses:
 *       200:
 *         description: Objectif modifié
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Objectif' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.put("/:id", objectifController.update);

// Supprimer un de mes objectifs
/**
 * @openapi
 * /objectifs/{id}:
 *   delete:
 *     tags: [Objectifs]
 *     summary: Supprimer un objectif
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200: { $ref: '#/components/responses/Supprime' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.delete("/:id", objectifController.remove);

module.exports = router;
