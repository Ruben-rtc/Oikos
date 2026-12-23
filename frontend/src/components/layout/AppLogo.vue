<!--
  Fichier     : frontend/src/components/layout/AppLogo.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Logo « oikos » suivi d'un point en dégradé (docs/design.md 3.3).
-->

<template>
  <span class="logo">oikos<b></b></span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: baseline;
  font: 800 24px/1 var(--font-display);
  letter-spacing: -0.04em;
}
b {
  width: 9px;
  height: 9px;
  margin-left: 3px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--grad-a), var(--grad-b));
}
</style>
