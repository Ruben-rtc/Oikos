/**
 * Fichier     : backend/src/routes/objectifRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 23.12.2026
 * Description : Routes CRUD des objectifs et route de projection.
 */

const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const objectifController = require("../controllers/objectifController");

// Toutes les routes des objectifs sont protégées
router.use(auth);

// Lister mes objectifs (le principal en premier) + alerte de capacité d'épargne
router.get("/", objectifController.getAll);

// Projection de l'achat en 3 scénarios (US-12)
router.get("/:id/projection", objectifController.getProjection);

// Afficher un de mes objectifs
router.get("/:id", objectifController.getById);

// Créer un objectif
router.post("/", objectifController.create);

// Modifier un de mes objectifs
router.put("/:id", objectifController.update);

// Supprimer un de mes objectifs
router.delete("/:id", objectifController.remove);

module.exports = router;
