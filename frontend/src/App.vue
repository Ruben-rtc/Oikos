<!--
  Fichier     : frontend/src/App.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Composant racine : texture, en-tête, bandeau de la démo et zone d'affichage des pages.
-->

<script setup>
import { useRouter } from "vue-router";
import AppHeader from "./components/layout/AppHeader.vue";
import BaseButton from "./components/ui/BaseButton.vue";
import { useAuthStore } from "./stores/auth";
import { reinitialiserDemo } from "./services/demo/demoApi";

const auth = useAuthStore();
const router = useRouter();

function quitterDemo() {
  auth.logout();
  router.push({ name: "connexion" });
}

function recommencerDemo() {
  reinitialiserDemo();
  location.reload(); // relit toutes les données de la page
}
</script>

<template>
  <!-- Texture décorative (docs/design.md 2.6) -->
  <div class="paper" aria-hidden="true"></div>
  <div class="grain" aria-hidden="true"></div>

  <AppHeader v-if="auth.estConnecte" />

  <main class="wrap">
    <div v-if="auth.estDemo" class="bandeau" role="status">
      <p><strong>Mode démo.</strong> Données fictives, gardées dans ton navigateur.</p>
      <div>
        <BaseButton variant="discret" @click="recommencerDemo">Réinitialiser</BaseButton>
        <BaseButton variant="discret" @click="quitterDemo">Quitter la démo</BaseButton>
      </div>
    </div>
    <RouterView />
  </main>
</template>

<style scoped>
.bandeau {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0 var(--space-4);
  margin-top: var(--space-4);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-6);
  border: 1px solid var(--stroke);
  border-radius: var(--radius-xl);
  color: var(--mute);
  font-size: 15px;
}
.bandeau strong {
  color: var(--text);
}
</style>
