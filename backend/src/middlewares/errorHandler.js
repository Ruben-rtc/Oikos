/**
 * Fichier     : backend/src/middlewares/errorHandler.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Gestion centralisée des erreurs : toujours un code HTTP et un JSON { message }.
 */

const HttpError = require("../utils/HttpError");

// Erreurs de lecture du corps de la requête (express.json()) : le « type » donné par Express
const ERREURS_CORPS = {
  "entity.parse.failed": "Le JSON envoyé est mal formé",
  "entity.too.large": "La requête est trop volumineuse",
};

// Données refusées par MySQL, si un contrôleur ne les a pas déjà vérifiées
const ERREURS_MYSQL = {
  ER_DATA_TOO_LONG: [400, "Une des valeurs est trop longue"],
  ER_WARN_DATA_OUT_OF_RANGE: [400, "Un des nombres est trop grand"],
  ER_DUP_ENTRY: [409, "Cet élément existe déjà"],
};

// Aucune route ne correspond : 404
function routeInconnue(req, res, next) {
  next(new HttpError(404, "Route introuvable"));
}

// Les 4 paramètres sont obligatoires : c'est ainsi qu'Express reconnaît un gestionnaire d'erreurs
function errorHandler(err, req, res, next) {
  // La réponse est déjà partie : on laisse Express fermer la connexion
  if (res.headersSent) {
    return next(err);
  }

  // 1. Donnée refusée par MySQL
  if (ERREURS_MYSQL[err.code]) {
    const [status, message] = ERREURS_MYSQL[err.code];
    return res.status(status).json({ message });
  }

  // 2. Erreur de la requête (4xx) : le message explique quoi corriger
  if (err.status >= 400 && err.status < 500) {
    const message =
      err instanceof HttpError
        ? err.message
        : ERREURS_CORPS[err.type] || "Requête invalide";
    return res.status(err.status).json({ message });
  }

  // 3. Tout le reste est une erreur du serveur : le détail va dans la console, jamais dans la réponse
  console.error(err);
  return res.status(500).json({ message: "Erreur interne du serveur" });
}

module.exports = { routeInconnue, errorHandler };
