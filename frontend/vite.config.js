/**
 * Fichier     : frontend/vite.config.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Configuration de Vite (serveur de développement et build).
 */

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: { port: 5173 },
});
