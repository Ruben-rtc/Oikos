/**
 * Fichier     : frontend/src/services/chargeService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Appels API des charges et des calculs mensuel / échéances.
 */

import { get, post, put, del } from "./api";

export const getAll = () => get("/charges");
export const getById = (id) => get(`/charges/${id}`);
export const create = (charge) => post("/charges", charge);
export const update = (id, charge) => put(`/charges/${id}`, charge);
export const remove = (id) => del(`/charges/${id}`);

// Coût mensuel de chaque charge → { charges, total, total_need, total_want }
export const getMensuel = () => get("/charges/mensuel");

// Factures des prochains jours → { from, to, charges, total }
export const getEcheances = (jours = 30) => get(`/charges/echeances?jours=${jours}`);
