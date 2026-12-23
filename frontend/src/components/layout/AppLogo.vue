<!--
  Fichier     : frontend/src/components/layout/AppLogo.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Logo « oikos » suivi d'un point orange (docs/design.md 3.3).
-->

<template>
  <span class="logo">oikos<b></b></span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: baseline;
  font: 700 24px/1 var(--font-title);
  letter-spacing: -0.04em;
}
b {
  width: 7px;
  height: 7px;
  margin-left: 3px;
  border-radius: 50%;
  background: var(--marque);
}
</style>
