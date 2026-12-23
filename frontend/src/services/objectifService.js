/**
 * Fichier     : frontend/src/services/objectifService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Appels API des objectifs d'achat.
 */

import { get, post, put, del } from "./api";

// → { goals, total_monthly_savings, savings_capacity, warning }
export const getAll = () => get("/objectifs");
export const getById = (id) => get(`/objectifs/${id}`);
export const create = (objectif) => post("/objectifs", objectif);
export const update = (id, objectif) => put(`/objectifs/${id}`, objectif);
export const remove = (id) => del(`/objectifs/${id}`);

// Année d'achat selon le placement → { start_year, equity_target, scenarios, investments: { compte, obligations, actions } }
// Chaque placement a trois projections : low, middle et high (rendement le plus bas, moyen, le plus haut)
export const getProjection = (id) => get(`/objectifs/${id}/projection`);
