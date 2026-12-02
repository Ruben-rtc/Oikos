/**
 * Fichier     : backend/src/middlewares/auth.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Vérifie le token JWT et ajoute l'utilisateur connecté à la requête.
 */

const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  // 1. Lire l'en-tête Authorization
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token non fourni ou invalide" });
  }

  // 2. Garder seulement le token (la partie après "Bearer ")
  const token = header.split(" ")[1];

  // 3. Vérifier le token
  try {
    const contenu = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = contenu.id;
    next();
  } catch (erreur) {
    return res.status(401).json({ message: "Token invalide ou expiré" });
  }
}

module.exports = auth;
