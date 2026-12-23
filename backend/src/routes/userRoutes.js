/**
 * Fichier     : backend/src/routes/userRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Note        : Commentaires @openapi (documentation) générés par l'IA (Claude)
 * Description : Routes du compte de l'utilisateur connecté (protégées par JWT).
 */

const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const userController = require("../controllers/userController");

// GET : Route pour récupérer les informations de l'utilisateur connecté
/**
 * @openapi
 * /users/me:
 *   get:
 *     tags: [Profil]
 *     summary: Lire mon profil
 *     responses:
 *       200:
 *         description: Mon profil
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Profil' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.get("/me", auth, userController.getMe);

// PUT : Route pour mettre à jour les informations de l'utilisateur connecté
/**
 * @openapi
 * /users/me:
 *   put:
 *     tags: [Profil]
 *     summary: Modifier mon profil
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ProfilSaisi' }
 *     responses:
 *       200:
 *         description: Profil à jour
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Profil' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.put("/me", auth, userController.updateMe);

// DELETE : Route pour supprimer le compte de l'utilisateur connecté
/**
 * @openapi
 * /users/me:
 *   delete:
 *     tags: [Profil]
 *     summary: Supprimer mon compte et toutes ses données
 *     responses:
 *       204:
 *         description: Compte supprimé
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.delete("/me", auth, userController.deleteMe);

module.exports = router;
