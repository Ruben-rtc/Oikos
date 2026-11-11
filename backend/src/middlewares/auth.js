/**
 * Fichier     : backend/src/middlewares/auth.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Vérifie le token JWT et ajoute l'utilisateur connecté à la requête.
 */

// TODO : lire l'en-tête Authorization (Bearer <token>)
// TODO : vérifier le token avec JWT_SECRET
// TODO : si absent ou invalide -> 401
// TODO : sinon placer l'id de l'utilisateur dans req et appeler next()
