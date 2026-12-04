/**
 * Fichier     : backend/src/models/userModel.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Requêtes SQL sur la table des utilisateurs.
 */

// Import de la base de données
const db = require("../config/db");

// Trouver l'email
async function findByEmail(email) {
  const [rows] = await db.query("SELECT * FROM users WHERE email=?", [email]);
  return rows[0];
}

// Créer un utilisateur
async function create(firstname, lastname, email, birthdate, password) {
  const [result] = await db.query(
    "INSERT INTO users(firstname, lastname, email, birthdate, password) VALUES(?,?,?,?,?)",
    [firstname, lastname, email, birthdate, password],
  );
  return result.insertId;
}

// Trouver un utilisateur par son ID
async function findById(id) {
  const [rows] = await db.query(
    "SELECT id, email, firstname, lastname, birthdate, monthly_net_income, annual_gross_income FROM users WHERE id=?",
    [id],
  );
  return rows[0];
}

// Mettre à jour un utilisateur
async function update(
  id,
  firstname,
  lastname,
  email,
  birthdate,
  monthly_net_income,
  annual_gross_income,
) {
  const [result] = await db.query(
    "UPDATE users SET firstname=?, lastname=?, email=?, birthdate=?, monthly_net_income=?, annual_gross_income=? WHERE id=?",
    [
      firstname,
      lastname,
      email,
      birthdate,
      monthly_net_income,
      annual_gross_income,
      id,
    ],
  );
  return result.affectedRows > 0;
}

// Supprimer un utilisateur
async function remove(id) {
  const [result] = await db.query("DELETE FROM users WHERE id=?", [id]);
  return result.affectedRows > 0;
}

module.exports = { findByEmail, create, findById, update, remove };
