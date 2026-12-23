<!--
  Fichier     : frontend/src/components/layout/AppNav.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Navigation principale entre les pages.
-->

<script setup>
const liens = [
  { vers: "/", libelle: "Aperçu" },
  { vers: "/charges", libelle: "Charges" },
  { vers: "/categories", libelle: "Catégories" },
  { vers: "/objectifs", libelle: "Objectifs" },
  { vers: "/profil", libelle: "Profil" },
];
</script>

<template>
  <nav class="liens" aria-label="Navigation principale">
    <!-- RouterLink ajoute aria-current="page" sur la page active -->
    <RouterLink v-for="lien in liens" :key="lien.vers" :to="lien.vers">{{ lien.libelle }}</RouterLink>
  </nav>
</template>

<style scoped>
.liens {
  display: flex;
  gap: var(--space-1);
}
a {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0 var(--space-4);
  border-radius: var(--radius-full);
  color: var(--mute);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color var(--duration-fast), background var(--duration-fast);
}
a:hover {
  color: var(--text);
  background: var(--soft);
}
a[aria-current="page"] {
  color: var(--knob-text);
  background: var(--knob);
}
</style>
