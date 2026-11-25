/**
 * Fichier     : backend/server.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Point d'entrée : charge le .env et démarre le serveur Express.
 */

require('dotenv').config(); // charger le .env (dotenv est dans package.json)

// récupere l'application Express
const app = require('./src/app')

// Démarrer le serveur
app.listen(process.env.PORT, () => {
    console.log(`Serveur démarré sur le port ${process.env.PORT}`);
});