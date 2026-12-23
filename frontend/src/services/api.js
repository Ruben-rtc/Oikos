/**
 * Fichier     : frontend/src/services/api.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Client HTTP : appelle l'API Oikos avec fetch() et ajoute le token JWT.
 *               En mode démo, la requête est traitée dans le navigateur (services/demo/demoApi.js).
 */

import { API_URL, CLES, lireStockage } from "../utils/constants";
import { requeteDemo } from "./demo/demoApi";
import { ErreurApi } from "./erreurApi";


// Fonction appelée quand le token n'est plus valable (branchée dans main.js)
let quandSessionExpiree = () => {};
export function surSessionExpiree(fonction) {
  quandSessionExpiree = fonction;
}

// Envoyer une requête et renvoyer la réponse JSON
async function request(methode, chemin, corps) {
  // Mode démo : aucune requête réseau
  if (lireStockage(CLES.mode) === "demo") {
    return requeteDemo(methode, chemin, corps);
  }

  const token = lireStockage(CLES.token);
  const entetes = {};
  if (corps !== undefined) entetes["Content-Type"] = "application/json";
  if (token) entetes.Authorization = `Bearer ${token}`;

  let reponse;
  try {
    reponse = await fetch(API_URL + chemin, {
      method: methode,
      headers: entetes,
      body: corps === undefined ? undefined : JSON.stringify(corps),
    });
  } catch {
    // fetch() échoue seulement si le serveur est injoignable (ou bloqué par CORS)
    throw new ErreurApi(`L’API ne répond pas (${API_URL}). Vérifie que le backend est démarré.`, 0);
  }

  // 204 : réussite sans contenu (suppression du compte)
  if (reponse.status === 204) return null;

  // Une erreur 500 d'Express peut être du HTML : dans ce cas, pas de JSON à lire
  const donnees = await reponse.json().catch(() => null);

  if (!reponse.ok) {
    // Token expiré ou invalide. Sans token, un 401 est juste un mauvais mot de passe.
    if (reponse.status === 401 && token) quandSessionExpiree();
    throw new ErreurApi(donnees?.message ?? `Le serveur a rencontré une erreur (${reponse.status}).`, reponse.status);
  }
  return donnees;
}

export const get = (chemin) => request("GET", chemin);
export const post = (chemin, corps) => request("POST", chemin, corps);
export const put = (chemin, corps) => request("PUT", chemin, corps);
export const del = (chemin) => request("DELETE", chemin);
