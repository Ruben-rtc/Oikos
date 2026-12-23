/**
 * Fichier     : frontend/src/services/userService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Appels API du compte connecté.
 */

import { get, put, del } from "./api";

export const getMe = () => get("/users/me");
export const updateMe = (profil) => put("/users/me", profil);
export const deleteMe = () => del("/users/me");
