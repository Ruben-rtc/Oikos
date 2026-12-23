/**
 * Fichier     : backend/src/routes/chargeRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Note        : Commentaires @openapi (documentation) générés par l'IA (Claude)
 * Description : Routes CRUD des charges et routes de calcul (mensuel, échéances).
 */

// Importer express et créer un routeur
const express = require("express");
// Créer un routeur Express
const router = express.Router();
// Importer le middleware d'authentification et le contrôleur des charges
const auth = require("../middlewares/auth");
// Importer le contrôleur des charges
const chargeController = require("../controllers/chargeController");

// Les routes sont protégées par le middleware d'authentification
router.use(auth);

// Coût mensuel de chaque charge et totaux de mois
/**
 * @openapi
 * /charges/mensuel:
 *   get:
 *     tags: [Charges]
 *     summary: Coût mensuel de chaque charge et totaux du mois
 *     responses:
 *       200:
 *         description: Coûts ramenés à un mois
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Mensuel' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 */
router.get("/mensuel", chargeController.getMensuel);

// Factures à venir dans N prochains jours (?jours=30 par défaut)
/**
 * @openapi
 * /charges/echeances:
 *   get:
 *     tags: [Charges]
 *     summary: Factures à payer dans les N prochains jours
 *     parameters:
 *       - name: jours
 *         in: query
 *         description: Nombre de jours
 *         schema: { type: integer, minimum: 0, maximum: 365, default: 30 }
 *     responses:
 *       200:
 *         description: Factures triées par date
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Echeances' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 */
router.get("/echeances", chargeController.getEcheances);

// Lister les charges de l'utilisateur connecté
/**
 * @openapi
 * /charges:
 *   get:
 *     tags: [Charges]
 *     summary: Lister mes charges
 *     responses:
 *       200:
 *         description: Mes charges
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Charge' } }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 */
router.get("/", chargeController.getAll);

// Afficher les charges de l'utilisateur connecté par ID
/**
 * @openapi
 * /charges/{id}:
 *   get:
 *     tags: [Charges]
 *     summary: Afficher une charge
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: La charge
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Charge' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.get("/:id", chargeController.getById);

// Créer une charge pour l'utiliseur connecté
/**
 * @openapi
 * /charges:
 *   post:
 *     tags: [Charges]
 *     summary: Créer une charge
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ChargeSaisie' }
 *     responses:
 *       201:
 *         description: Charge créée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ChargeEnregistree' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.post("/", chargeController.create);

// Modifier une charge de l'utilisateur connecté
/**
 * @openapi
 * /charges/{id}:
 *   put:
 *     tags: [Charges]
 *     summary: Modifier une charge
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ChargeSaisie' }
 *     responses:
 *       200:
 *         description: Charge modifiée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ChargeEnregistree' }
 *       400: { $ref: '#/components/responses/Invalide' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 *       409: { $ref: '#/components/responses/Doublon' }
 */
router.put("/:id", chargeController.update);

// Supprimer une charge de l'utilisateur connecté
/**
 * @openapi
 * /charges/{id}:
 *   delete:
 *     tags: [Charges]
 *     summary: Supprimer une charge
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200: { $ref: '#/components/responses/Supprime' }
 *       401: { $ref: '#/components/responses/NonConnecte' }
 *       404: { $ref: '#/components/responses/Introuvable' }
 */
router.delete("/:id", chargeController.remove);

// Exporter le routeur
module.exports = router;
