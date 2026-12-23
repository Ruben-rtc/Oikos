<!--
  Fichier     : frontend/src/components/layout/AppHeader.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Barre flottante : logo, navigation, thème, profil et bouton « Ajouter une charge » (docs/design.md 6.9).
-->

<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import AppLogo from "./AppLogo.vue";
import AppNav from "./AppNav.vue";
import ThemeToggle from "../ui/ThemeToggle.vue";

// Menu ouvert ou fermé (petits écrans seulement)
const ouvert = ref(false);
const route = useRoute();
// Changer de page referme le menu
watch(() => route.fullPath, () => (ouvert.value = false));
</script>

<template>
  <header class="barre" @keydown.esc="ouvert = false">
    <div class="pilule">
      <RouterLink to="/" class="accueil" aria-label="Oikos, aperçu"><AppLogo /></RouterLink>
      <AppNav class="nav" :class="{ ouvert }" id="navigation" />

      <div class="outils">
        <ThemeToggle />
        <RouterLink to="/charges?ajouter=1" class="ajouter" aria-label="Ajouter une charge">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          <span>Ajouter une charge</span>
        </RouterLink>
        <button type="button" class="menu" :aria-expanded="ouvert" aria-controls="navigation" aria-label="Menu" @click="ouvert = !ouvert">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.barre {
  position: sticky;
  top: var(--space-4);
  z-index: 10;
  max-width: 1240px;
  margin: var(--space-4) auto 0;
  padding: 0 var(--space-8);
}
.pilule {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  height: 60px;
  padding: 0 8px 0 18px;
  border: 1px solid var(--stroke);
  border-radius: var(--radius-xl);
  background: var(--nav-bg);
  backdrop-filter: blur(12px);
}
.accueil {
  color: var(--text);
  text-decoration: none;
}
.outils {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.ajouter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-width: 44px;
  height: 44px;
  padding: 0 16px;
  border-radius: var(--radius-md);
  background: var(--marque);
  color: var(--on-marque);
  font: 600 14px/1 var(--font-sans);
  text-decoration: none;
  white-space: nowrap;
}
.ajouter:hover {
  opacity: 0.88;
}
.menu {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--soft);
  color: var(--text);
  cursor: pointer;
}

/* Petits écrans : les liens passent dans un menu sous la barre */
@media (max-width: 1079px) {
  .menu {
    display: grid;
  }
  .nav {
    display: none;
  }
  .nav.ouvert {
    display: flex;
    position: absolute;
    top: 68px;
    right: 0;
    flex-direction: column;
    min-width: 220px;
    padding: var(--space-2);
    border: 1px solid var(--stroke);
    border-radius: var(--radius-xl);
    background: var(--card);
  }
}
@media (max-width: 719px) {
  .barre {
    padding: 0 var(--space-4);
  }
  .ajouter {
    padding: 0;
  }
  .ajouter span {
    display: none;
  }
}
</style>
