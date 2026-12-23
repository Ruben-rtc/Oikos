/**
 * Fichier     : backend/src/utils/HttpError.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Erreur avec un code HTTP, traitée ensuite par middlewares/errorHandler.js.
 */

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = HttpError;
