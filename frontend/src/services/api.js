/**
 * Fichier     : frontend/src/services/api.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Client HTTP : appelle l'API Oikos avec fetch() et ajoute le token JWT.
 */

// TODO : URL de base depuis import.meta.env.VITE_API_URL
// TODO : fonction request(méthode, chemin, corps) :
//   - ajoute Content-Type: application/json
//   - ajoute Authorization: Bearer <token> si connecté
//   - si 401 -> déconnecter et rediriger vers /connexion
//   - si erreur -> lever une erreur avec le message renvoyé par l'API
// TODO : exporter get, post, put, del
