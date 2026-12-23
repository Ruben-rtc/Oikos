/**
 * Fichier     : frontend/src/main.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Point d'entrée Vue : crée l'application, branche Pinia et le routeur.
 */

import { createApp } from "vue";
import { createPinia } from "pinia";
import "./assets/styles/tokens.css";
import "./assets/styles/base.css";
import App from "./App.vue";
import router from "./router";
import { surSessionExpiree } from "./services/api";
import { useAuthStore } from "./stores/auth";
import { appliquerTheme, themeMemorise } from "./utils/theme";

// Le thème d'abord, pour ne pas voir un éclair clair en thème sombre
appliquerTheme(themeMemorise());

const app = createApp(App);
app.use(createPinia()); // avant le routeur : sa garde lit le store auth
app.use(router);

// Token expiré : on oublie la session et on revient à la connexion
surSessionExpiree(() => {
  useAuthStore().logout();
  router.push({ name: "connexion", query: { expiree: "1" } });
});

app.mount("#app");
