/**
 * Fichier     : backend/src/models/objectifModel.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Requêtes SQL sur la table des objectifs (filtrées par utilisateur).
 */

// const db = require('../config/db');

// TODO : findAllByUser, findById, create, update, remove

const db = require("..config/db");

// MySQL is_main en 0 /1 : on le transforme en false / true pour l'API
// ({ ...objectif } copie toutes les propriétés de l'objectif, puis on remplace is_main)
function avecBoolean(objectif) {
    return { ...objectif, is_main: objectif.is_main === 1 };
}

// Lister les objectifs de l'utilisateur : le principal en premier, puis par libellé
async function findAllByUser(userId) {
    const [rows] = await db.query(
        "SELECT id, label, price, current_savings, monthly_savings, is_main FROM goals WHERE user_id=? ORDER BY is_main DESC, label",
        [userId],
    );
    return rows.map(avecBoolean);
}

// Chercher un objectif de l'utilisateur par son ID (pour le 404)
async function findById(id, userId) {
    const [rows] = await db.query(
        "SELECT id, label, price, current_savings, monthly_savings, is_main FROM goals WHERE id=? AND user_id=?",
        [id, userId]
    );

    // pas trouvé c'est undefined (le controleur devra renvoyer 404)
    if (!rows[0]) {
        return undefined;
    }
    return avecBoolean(rows[0])
}

// Chercher un objectif de l'utilisateur par son libellé (pour le 409)
async function findByLabel(label, userId) {
    const [rows] = await db.query(
        "SELECT id FROM goals WHERE label=? and user_id=?",
        [label, userId],
    );
    return rows[0];
}

// Créer un objectif ; renvoie son ID
async function create(label, price, currentSavings, monthlySavings, isMain, userId) {
    const [result] = await db.query(
        "INSERT INTO goals(label, price, current_savings, monthly_savings, is_main, user_id) VALUES(?,?,?,?,?,?)",
        [label, price, currentSavings, monthlySavings, isMain, userId],
    );
    return result.insertId;
}

// Modifier un objectif de l'utilisateur ; renvoie true s'il a été trouvé
async function update(id, label, price, currentSavings, monthlySavings, isMain, userId) {
    const [result] = await db.query(
        "UPDATE goals SET label=?, price=?, current_savings=?, monthly_savings=?, is_main=? WHERE id=? AND user_id=?",
        [label, price, currentSavings, monthlySavings, isMain, id, userId],
    );
    return result.affectedRows > 0;
}

// Supprimer un objectif de l'utilisateur ; renvoie true s'il a été trouvé
async function remove(id, userId) {
    const [result] = await db.query(
        "DELETE FROM goals WHERE id=? AND user_id=?",
        [id, userId],
    );
    return result.affectedRows > 0;
}

// Retirer la marque « principal » de TOUS les objectifs de l'utilisateur
// (appelé juste avant d'en marquer un nouveau : il n'en reste qu'un)
async function retirerPrincipal(userId) {
    await db.query("UPDATE goals SET is_main=false WHERE user_id=?", [userId]);
}

module.exports = { findAllByUser, findById, findByLabel, create, update, remove, retirerPrincipal };
