/**
 * Fichier     : backend/src/models/categoryModel.js
 * Auteur      : Ruben ten Cate
 * Date        : 03.12.2026
 * Description : Requêtes SQL sur la table des catégories (filtrées par utilisateur).
 */

const db = require("../config/db");

// Chercher une catégorie de l'utilisateur par son nom (pour le 409)
async function findByName(name, userId) {
  const [rows] = await db.query(
    "SELECT * FROM categories WHERE name=? AND user_id=?",
    [name, userId],
  );
  return rows[0];
}

// Chercher une catégorie de l'utilisateur par son ID (pour le 404)
async function findById(id, userId) {
    const [rows] = await db.query(
        "SELECT id, name, type FROM categories WHERE id=? AND user_id=?",
        [id, userId],
    );
    return rows[0];
}

// Créer une catégorie pour l'utilisateur
async function create(name, type, userId) {
  const [result] = await db.query(
    "INSERT INTO categories(name, type, user_id) VALUES(?,?,?)",
    [name, type, userId],
  );
  return result.insertId;
}

// Lister toutes les catégories de l'utilisateur
async function findAllByUser(userId) {
    const [rows] = await db.query(
        "SELECT id, name, type FROM categories WHERE user_id=? ORDER BY name",
        [userId],
    );
    return rows;
}

// Mettre à jour une catégorie de l'utilisateur
async function update(id, name, type, userId) {
    const [result] = await db.query(
        "UPDATE categories SET name=?, type=? WHERE id=? AND user_id=?",
        [name, type, id, userId],
    );
    return result.affectedRows > 0;
}

// Compter les charges d'une catégorie pour un utilisateur (pour le 400)
async function countExpenses(categoryId) {
    const [rows] = await db.query(
        "SELECT COUNT(*) AS total FROM expenses WHERE category_id=?",
        [categoryId],
    );
    return rows[0].total;
}

// Supprimer une catégorie de l'utilisateur
async function remove(id, userId) {
    const [result] = await db.query(
        "DELETE FROM categories WHERE id=? AND user_id=?",
        [id, userId],
    );
    return result.affectedRows > 0;
}

// Exports des fonctions du modèle Catégorie pour les utiliser dans le controller
module.exports = { findByName, findById, create, findAllByUser, update, countExpenses, remove };
