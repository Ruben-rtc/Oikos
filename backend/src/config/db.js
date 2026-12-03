/**
 * Fichier     : backend/src/config/db.js
 * Auteur      : Ruben ten Cate
 * Date        : 25.11.2026
 * Description : Connexion à la base MySQL (pool mysql2) à partir des variables du .env.
 */

const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true, // pour que les dates soient renvoyées en string et non en Date
  decimalNumbers: true, // pour que les nombres décimaux soient renvoyés en Number et non en string
});

module.exports = pool;
