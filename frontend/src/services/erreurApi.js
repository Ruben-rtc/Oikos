/**
 * Fichier     : frontend/src/services/erreurApi.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Erreur renvoyée par l'API : message lisible + code HTTP (0 = l'API ne répond pas).
 */

export class ErreurApi extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
