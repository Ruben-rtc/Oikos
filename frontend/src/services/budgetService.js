/**
 * Fichier     : frontend/src/services/budgetService.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Appel API de la répartition 50/30/20.
 */

import { get } from "./api";

// → { monthly_net_income, needs, wants, savings, warning } ; erreur 400 si le revenu net manque
export const getRepartition = () => get("/budget/repartition");
