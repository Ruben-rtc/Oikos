/**
 * Fichier     : backend/src/controllers/categoryController.js
 * Auteur      : Ruben ten Cate
 * Date        : 04.12.2026
 * Description : CRUD des catégories de l'utilisateur connecté.
 */

// Le controler de catégorie est responsable de la logique métier des routes de catégorie. 
// Il utilise le modèle de catégorie pour interagir avec la base de données et renvoie les réponses appropriées aux requêtes HTTP.
const categoryModel = require("../models/categoryModel");

// Créer une catégorie pour l'utilisateur connecté
async function create(req, res) {
    const { name, type } = req.body;

    // 1. Les champs obligatoires pour les catégories sont le nom et le type (400)
    if (!name || !type) {
        return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    // 2. Le nom ne doit pas dépasser la taille de la colonne (varchar(100))
    if (name.length > 100) {
        return res.status(400).json({ message: "Nom de catégorie trop long (max 100 caractères)" });
    }

    // 3. Vérifier que le type est valide : soit "need" soit "want" (400)
    if (type !== "need" && type !== "want") {
        return res.status(400).json({ message: "Type de catégorie invalide" });
    }

    // 4. Vérifier que le nom est déjà utilisé par une des catégories de l'utilisateur (409)
    const categorieExistante = await categoryModel.findByName(name, req.userId);
    if (categorieExistante) {
        return res.status(409).json({ message: "Nom de catégorie déjà utilisé" });
    }

    // 5. Créer la catégorie pour l'utilisateur connecté (201)
    const id = await categoryModel.create(name, type, req.userId);
    return res.status(201).json({ id, name, type });

}

// Lister toutes les catégories de l'utilisateur connecté
async function getAll(req, res) {
    const categories = await categoryModel.findAllByUser(req.userId);
    return res.status(200).json(categories);
}

// Afficher une catégorie de l'utilisateur
async function getById(req, res) {
    const { id } = req.params;
    const categorie = await categoryModel.findById(id, req.userId);

    if (!categorie) {
        return res.status(404).json({ message: "Catégorie introuvable" });
    }

    // Ajouter le nombre de charges à la réponse pour prévenir avant une suppression
    // Ajoute une propriété à l'objet pour avoir une réponse de type { "id": 5, "name": "Logement", "type": "need", "expense_count": 3 }
    categorie.expense_count = await
    categoryModel.countExpenses(categorie.id)

    return res.status(200).json(categorie);
}

// Mettre a jour une catégorie de l'utilisateur connecté
async function update(req, res) {
    const { id } = req.params;
    const { name, type } = req.body;

    // 1. Vérifier les champs manquants (400)
    if (!name || !type) {
        return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    // 2. Vérifier la longueur du nom (400)
    if (name.length > 100) {
        return res.status(400).json({ message: "Nom de catégorie trop long (max 100 caractères)" });
    }

    // 3. Vérifier le type (400)
    if (type !== "need" && type !== "want") {
        return res.status(400).json({ message: "Type de catégorie invalide" });
    }

    // 4. Vérifier que la catégorie existe et appartient à l'utilisateur (404)
    const categorie = await categoryModel.findById(id, req.userId);
    if (!categorie) {
        return res.status(404).json({ message: "Catégorie introuvable" });
    }

    // 5. Vérifier que le nom n'est pas déjà utilisé par une autre catégorie de l'utilisateur (409)
    const categorieExistante = await categoryModel.findByName(name, req.userId);
    if (categorieExistante && categorieExistante.id !== parseInt(id)) {
        return res.status(409).json({ message: "Nom de catégorie déjà utilisé" });
    }

    // 6. Mettre à jour la catégorie (200)
    await categoryModel.update(id, name, type, req.userId);
    return res.status(200).json({ id: categorie.id, name, type });

}

// Supprimer une catégorie de l'utilisateur connecté
async function remove(req, res) {
    const { id } = req.params;

    // 1. Vérifier que la catégorie existe et appartient à l'utilisateur (404)
    const categorie = await categoryModel.findById(id, req.userId);
    if (!categorie) {
        return res.status(404).json({ message: "Catégorie introuvable" });
    }

    // Compter les charges AVANT de supprimer : après, la cascade les aura effacées
    const nbCharges = await
    categoryModel.countExpenses(id)

    // 2. Supprimer la catégorie (200)
    await categoryModel.remove(id, req.userId);
    return res.status(200).json({ message: "Catégorie supprimée", expense_count: nbCharges });
}

// Exports 
module.exports = { create, getAll, getById, update, remove };
