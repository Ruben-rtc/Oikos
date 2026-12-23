/**
 * Fichier     : frontend/src/services/objectifService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Appels API des objectifs d'achat.
 */

import { get, post, put, del } from "./api";

// → { goals, total_monthly_savings, savings_capacity, warning }
export const getAll = () => get("/objectifs");
export const getById = (id) => get(`/objectifs/${id}`);
export const create = (objectif) => post("/objectifs", objectif);
export const update = (id, objectif) => put(`/objectifs/${id}`, objectif);
export const remove = (id) => del(`/objectifs/${id}`);

// Année d'achat selon 3 scénarios → { start_year, equity_target, scenarios: { prudent, realiste, favorable } }
export const getProjection = (id) => get(`/objectifs/${id}/projection`);
