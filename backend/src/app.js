/**
 * Fichier     : backend/src/app.js
 * Auteur      : Ruben ten Cate
 * Date        : 23.12.2026
 * Description : Configuration de l'application Express : middlewares, routes et gestion des erreurs.
 */

// TODO : créer l'application Express
// TODO : activer la lecture du JSON (express.json())
// TODO : monter les routes :
//   /auth        -> routes/authRoutes
//   /users       -> routes/userRoutes
//   /categories  -> routes/categoryRoutes
//   /charges     -> routes/chargeRoutes
//   /objectifs   -> routes/objectifRoutes
//   /budget      -> routes/budgetRoutes
// TODO : réponse 404 pour les routes inconnues
// TODO : brancher le middleware de gestion des erreurs (en dernier)
// TODO : exporter l'application

// Import de express depuis package.json
const express = require("express");
const cors = require("cors");

// Créer l'application
const app = express();

// CORS : par défaut, un navigateur refuse qu'un site appelle une API d'une autre adresse.
// On autorise seulement le frontend Oikos : en local (Vite) et publié sur GitHub Pages.
const ORIGINES_AUTORISEES = [
  "http://localhost:5173",
  "http://localhost:4173",
  "https://ruben-rtc.github.io",
];
app.use(cors({ origin: ORIGINES_AUTORISEES }));

// Lire le JSON
app.use(express.json());

// Brancher les routes d'authentification
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

// Brancher les routes de l'utilisateur
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);

// Brancher les routes des catégories
const categoryRoutes = require("./routes/categoryRoutes");
app.use("/categories", categoryRoutes);

// Brancher les routes des charges
const chargeRoutes = require("./routes/chargeRoutes");
app.use("/charges", chargeRoutes);

// brancher les routes du budget
const budgetRoutes = require("./routes/budgetRoutes");
app.use("/budget", budgetRoutes);

// brancher les routes des objectifs
const objectifRoutes = require("./routes/objectifRoutes");
app.use("/objectifs", objectifRoutes);

// Exporter l'application
module.exports = app;
