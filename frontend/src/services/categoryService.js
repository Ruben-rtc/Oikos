/**
 * Fichier     : frontend/src/services/categoryService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Appels API des catégories.
 */

import { get, post, put, del } from "./api";

export const getAll = () => get("/categories");
// Contient aussi expense_count : le nombre de charges de la catégorie
export const getById = (id) => get(`/categories/${id}`);
export const create = (categorie) => post("/categories", categorie);
export const update = (id, categorie) => put(`/categories/${id}`, categorie);
// Attention : supprime aussi les charges de la catégorie
export const remove = (id) => del(`/categories/${id}`);
