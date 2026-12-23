<!--
  Fichier     : frontend/src/components/ui/ThemeToggle.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Bascule entre thème clair (papier) et sombre (graphite) (docs/design.md 6.9).
-->

<script setup>
import { ref } from "vue";
import { memoriserTheme } from "../../utils/theme";

const theme = ref(document.documentElement.dataset.theme);

function basculer() {
  theme.value = theme.value === "clair" ? "sombre" : "clair";
  memoriserTheme(theme.value);
}
</script>

<template>
  <button
    type="button"
    class="theme"
    :aria-label="theme === 'clair' ? 'Passer au thème sombre' : 'Passer au thème clair'"
    @click="basculer"
  >
    <!-- Lune en thème clair, soleil en thème sombre : l'icône montre ce que fait le bouton -->
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path v-if="theme === 'clair'" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      <g v-else><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g>
    </svg>
  </button>
</template>

<style scoped>
.theme {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: var(--soft);
  color: var(--text);
  cursor: pointer;
}
.theme:hover {
  border-color: var(--line-2);
}
</style>
