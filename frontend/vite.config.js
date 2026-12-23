/**
 * Fichier     : frontend/vite.config.js
 * Auteur      : Ruben ten Cate
 * Date        : 23.12.2026
 * Description : Configuration de Vite (serveur de développement et build).
 */

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // Chemins relatifs : le site marche aussi dans un sous-dossier (ruben-rtc.github.io/Oikos/)
  base: "./",
  server: { port: 5173 },
});
