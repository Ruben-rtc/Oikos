/**
 * Fichier     : backend/src/models/chargeModel.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Requêtes SQL sur la table des charges (filtrées par utilisateur).
 */

const db = require('../config/db');

// TODO : findAllByUser, findById, create, update, remove

// Créer une charge dans une catégorie
async function create(label, amount, frequencyMonths, referenceDate, categoryId) {
    const [result] = await db.query(
        "INSERT INTO expenses (label, amount, frequency_months, reference_date, category_id) VALUES (?, ?, ?, ?, ?)",
        [label, amount, frequencyMonths, referenceDate, categoryId],
    );
    return result.insertId;
}

// Lister toutes les charges d'un utilisateur
async function findAllByUser(userId) {
    const [rows] = await db.query(
        `SELECT e.id, e.label, e.amount, e.frequency_months, e.reference_date, c.id AS category_id, c.name AS category_name, c.type AS category_type
         FROM expenses e
         JOIN categories c ON e.category_id = c.id
         WHERE c.user_id = ?`,
        [userId]
    );
    return rows;
}

// Chercher une charge par son ID et l'ID de l'utilisateur
async function findById(id, userId) {
    const [rows] = await db.query(
        `SELECT e.id, e.label, e.amount, e.frequency_months, e.reference_date, c.id AS category_id, c.name AS category_name, c.type AS category_type
         FROM expenses e
         JOIN categories c ON e.category_id = c.id
         WHERE e.id = ? AND c.user_id = ?`,
        [id, userId]
    );
    return rows[0];
}

// Mettre à jour une charge avec Join pour s'assurer que la charge appartient à l'utilisateur
async function update(id, label, amount, frequencyMonths, referenceDate, categoryId, userId) {
    const [result] = await db.query(
        `UPDATE expenses e
         JOIN categories c ON e.category_id = c.id
         SET e.label = ?, e.amount = ?, e.frequency_months = ?, e.reference_date = ?, e.category_id = ?
         WHERE e.id = ? AND c.user_id = ?`,
        [label, amount, frequencyMonths, referenceDate, categoryId, id, userId]
    );
    return result.affectedRows > 0;
}

// Supprimer une charge avec Join pour s'assurer que la charge appartient à l'utilisateur
async function remove(id, userId) {
    const [result] = await db.query(
        `DELETE e FROM expenses e
         JOIN categories c ON e.category_id = c.id
         WHERE e.id = ? AND c.user_id = ?`,
        [id, userId]
    );
    return result.affectedRows > 0;
}

// Exporter les fonctions pour les utiliser dans le contrôleur
module.exports = { create, findAllByUser, findById, update, remove };

