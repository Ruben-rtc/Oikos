/**
 * Fichier     : backend/src/routes/authRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 25.11.2026
 * Note        : Commentaires @openapi (documentation) générés par l'IA (Claude)
 * Description : Routes d'authentification (inscription et connexion), sans token.
 */

const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Créer un compte (inscription)
/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Authentification]
 *     summary: Créer un compte (inscription)
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Inscription' }
 *     responses:
 *       201:
 *         description: Compte créé
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/CompteCree' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.post("/register", authController.register);

// Se connecter et recevoir un token
/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Authentification]
 *     summary: Se connecter et recevoir un token
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Connexion' }
 *     responses:
 *       200:
 *         description: Token à envoyer dans l'en-tête Authorization
 *         content:
 *           application/json:
 *             schema: { type: object, properties: { token: { type: string } } }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/MauvaisIdentifiants' }
 */
router.post("/login", authController.login);

module.exports = router;
