/**
 * Fichier     : backend/src/routes/categoryRoutes.js
 * Auteur      : Ruben ten Cate
 * Date        : 26.12.2026
 * Description : Routes CRUD des catégories (protégées par JWT).
 */

const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const categoryController = require('../controllers/categoryController');

// TODO : protéger toutes les routes avec le middleware auth, le token
router.use(auth);

// Créer une catégorie pour l'utilisateur connecté
router.post('/', categoryController.create);

// Lister toutes les catégories de l'utilisateur connecté
router.get('/', categoryController.getAll);

// Chercher une catégorie de l'utilisateur connecté par son ID
router.get('/:id', categoryController.getById);

// Mettre à jour une catégorie de l'utilisateur connecté
router.put('/:id', categoryController.update);

// Supprimer une catégorie de l'utilisateur connecté
router.delete('/:id', categoryController.remove);

module.exports = router;
