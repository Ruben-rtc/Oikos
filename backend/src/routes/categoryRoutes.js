/**
 * Fichier     : backend/src/routes/categoryRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Note        : Commentaires @openapi (documentation) générés par l'IA (Claude)
 * Description : Routes CRUD des catégories (protégées par JWT).
 */

const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const categoryController = require('../controllers/categoryController');

router.use(auth);

// Créer une catégorie pour l'utilisateur connecté
/**
 * @openapi
 * /categories:
 *   post:
 *     tags: [Catégories]
 *     summary: Créer une catégorie
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CategorieSaisie' }
 *     responses:
 *       201:
 *         description: Catégorie créée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Categorie' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.post('/', categoryController.create);

// Lister toutes les catégories de l'utilisateur connecté
/**
 * @openapi
 * /categories:
 *   get:
 *     tags: [Catégories]
 *     summary: Lister mes catégories
 *     responses:
 *       200:
 *         description: Mes catégories
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Categorie' } }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 */
router.get('/', categoryController.getAll);

// Chercher une catégorie de l'utilisateur connecté par son ID
/**
 * @openapi
 * /categories/{id}:
 *   get:
 *     tags: [Catégories]
 *     summary: Afficher une catégorie et son nombre de charges
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: La catégorie
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/CategorieDetail' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.get('/:id', categoryController.getById);

// Mettre à jour une catégorie de l'utilisateur connecté
/**
 * @openapi
 * /categories/{id}:
 *   put:
 *     tags: [Catégories]
 *     summary: Modifier une catégorie
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CategorieSaisie' }
 *     responses:
 *       200:
 *         description: Catégorie modifiée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Categorie' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.put('/:id', categoryController.update);

// Supprimer une catégorie de l'utilisateur connecté
/**
 * @openapi
 * /categories/{id}:
 *   delete:
 *     tags: [Catégories]
 *     summary: Supprimer une catégorie et ses charges
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Catégorie supprimée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/CategorieSupprimee' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.delete('/:id', categoryController.remove);

module.exports = router;
