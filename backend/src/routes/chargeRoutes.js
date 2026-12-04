/**
 * Fichier     : backend/src/routes/chargeRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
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
router.get("/mensuel", chargeController.getMensuel);

// Factures à venir dans N prochains jours (?jours=30 par défaut)
router.get("/echeances", chargeController.getEcheances);

// Lister les charges de l'utilisateur connecté
router.get("/", chargeController.getAll);

// Afficher les charges de l'utilisateur connecté par ID
router.get("/:id", chargeController.getById);

// Créer une charge pour l'utiliseur connecté
router.post("/", chargeController.create);

// Modifier une charge de l'utilisateur connecté
router.put("/:id", chargeController.update);

// Supprimer une charge de l'utilisateur connecté
router.delete("/:id", chargeController.remove);

// Exporter le routeur
module.exports = router;
