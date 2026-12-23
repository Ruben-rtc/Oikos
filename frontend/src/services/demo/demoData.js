/**
 * Fichier     : frontend/src/services/demo/demoData.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Données d'exemple du mode démo (personne fictive). Les dates sont calculées à partir
 *               d'aujourd'hui, pour qu'il y ait toujours des factures à venir.
 */

import { aujourdhui, ajouterJours, ajouterMois } from "../../utils/dates";

export function donneesExemple() {
  const ajd = aujourdhui();
  // Une date de référence passée, dont la prochaine échéance tombe dans X jours
  const dans = (jours, frequence) => ajouterMois(ajouterJours(ajd, jours), -frequence);

  return {
    prochainId: 100,
    user: {
      id: 1,
      firstname: "Alex",
      lastname: "Exemple",
      email: "alex@exemple.ch",
      birthdate: "1996-05-14",
      monthly_net_income: 8200,
      annual_gross_income: 132000,
    },
    categories: [
      { id: 1, name: "Logement", type: "need" },
      { id: 2, name: "Santé", type: "need" },
      { id: 3, name: "Impôts", type: "need" },
      { id: 4, name: "Alimentation", type: "need" },
      { id: 5, name: "Loisirs", type: "want" },
      { id: 6, name: "Abonnements", type: "want" },
    ],
    charges: [
      { id: 10, label: "Loyer", amount: 1850, frequency_months: 1, reference_date: dans(9, 1), category_id: 1 },
      { id: 11, label: "Électricité", amount: 240, frequency_months: 3, reference_date: dans(3, 3), category_id: 1 },
      { id: 12, label: "Redevance Serafe", amount: 335, frequency_months: 12, reference_date: dans(75, 12), category_id: 1 },
      { id: 13, label: "Assurance maladie", amount: 412.6, frequency_months: 1, reference_date: dans(12, 1), category_id: 2 },
      { id: 14, label: "Dentiste", amount: 180, frequency_months: 6, reference_date: dans(110, 6), category_id: 2 },
      { id: 15, label: "Acomptes d’impôts", amount: 2400, frequency_months: 6, reference_date: dans(50, 6), category_id: 3 },
      { id: 16, label: "Courses", amount: 650, frequency_months: 1, reference_date: dans(5, 1), category_id: 4 },
      { id: 17, label: "Restaurants", amount: 300, frequency_months: 1, reference_date: dans(14, 1), category_id: 5 },
      { id: 18, label: "Fitness", amount: 690, frequency_months: 12, reference_date: dans(20, 12), category_id: 5 },
      { id: 19, label: "Vacances", amount: 2200, frequency_months: 12, reference_date: dans(190, 12), category_id: 5 },
      { id: 20, label: "Téléphone", amount: 79, frequency_months: 1, reference_date: dans(18, 1), category_id: 6 },
      { id: 21, label: "Streaming", amount: 24.9, frequency_months: 1, reference_date: dans(24, 1), category_id: 6 },
    ],
    goals: [
      { id: 30, label: "Appartement à Yverdon", price: 720000, current_savings: 92000, monthly_savings: 700, is_main: true },
      { id: 31, label: "Chalet en Valais", price: 380000, current_savings: 8000, monthly_savings: 250, is_main: false },
    ],
  };
}
