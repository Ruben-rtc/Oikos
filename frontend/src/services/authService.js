/**
 * Fichier     : frontend/src/services/authService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Appels API d'authentification.
 */

import { post } from "./api";

// Créer un compte : { firstname, lastname, email, birthdate, password }
export const register = (donnees) => post("/auth/register", donnees);

// Se connecter → { token }
export const login = (email, password) => post("/auth/login", { email, password });
