/**
 * Fichier     : backend/src/utils/validation.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Vérification du corps de toutes les requêtes, avant les contrôleurs.
 */

const HttpError = require("./HttpError");

// Champs qui doivent être du texte, toutes routes confondues
const CHAMPS_TEXTE = [
  "firstname",
  "lastname",
  "email",
  "birthdate",
  "password",
  "name",
  "type",
  "label",
  "reference_date",
];

function verifierCorps(req, res, next) {
  // Sans corps JSON, req.body vaut undefined : avec un objet vide,
  // les contrôleurs répondent « champs manquants » (400) au lieu de planter
  if (req.body === undefined) {
    req.body = {};
  }

  if (Array.isArray(req.body)) {
    throw new HttpError(400, "Le corps de la requête doit être un objet JSON");
  }

  for (const [champ, valeur] of Object.entries(req.body)) {
    // Une valeur absente est traitée par le contrôleur (« champs manquants »)
    if (valeur === null) {
      continue;
    }
    // Aucune route n'attend de liste ni d'objet. Les refuser protège aussi les requêtes SQL :
    // mysql2 transforme un objet en morceau de SQL (risque d'injection)
    if (typeof valeur === "object") {
      throw new HttpError(400, `Le champ « ${champ} » doit être une valeur simple`);
    }
    if (CHAMPS_TEXTE.includes(champ) && typeof valeur !== "string") {
      throw new HttpError(400, `Le champ « ${champ} » doit être un texte`);
    }
  }
  next();
}

module.exports = { verifierCorps };
