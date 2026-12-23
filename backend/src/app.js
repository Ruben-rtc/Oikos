/**
 * Fichier     : backend/src/app.js
 * Auteur      : Ruben ten Cate
 * Date        : 23.12.2026
 * Description : Configuration de l'application Express : middlewares, routes et gestion des erreurs.
 */

// Import de express depuis package.json
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const documentation = require("./config/swagger");
const { routeInconnue, errorHandler } = require("./middlewares/errorHandler");
const { verifierCorps } = require("./utils/validation");

// Créer l'application
const app = express();

// HORS PÉRIMÈTRE, généré par l'IA (Claude) : utile seulement à l'interface web.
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

// Vérifier le corps des requêtes (objet JSON, valeurs simples)
app.use(verifierCorps);

// HORS PÉRIMÈTRE, généré par l'IA (Claude) : page de documentation, créée depuis les commentaires des routes
app.use("/docs", swaggerUi.serve, swaggerUi.setup(documentation, { customSiteTitle: "API Oikos" }));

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

// Toujours en dernier : route inconnue (404), puis gestion de toutes les erreurs
app.use(routeInconnue);
app.use(errorHandler);

// Exporter l'application
module.exports = app;
