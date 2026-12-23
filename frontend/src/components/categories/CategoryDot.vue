<!--
  Fichier     : frontend/src/components/categories/CategoryDot.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Carré de couleur du type de catégorie + nom (docs/design.md 6.5).
-->

<script setup>
import { typeCategorie } from "../../utils/constants";

defineProps({
  nom: { type: String, required: true },
  type: { type: String, required: true }, // need ou want
});
</script>

<template>
  <span class="categorie">
    <span class="carre" :style="{ background: typeCategorie(type).couleur }"></span>{{ nom }}
    <!-- La couleur n'est jamais seule à porter l'information -->
    <span class="sr-only">({{ typeCategorie(type).libelle }})</span>
  </span>
</template>

<style scoped>
.categorie {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}
.carre {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
</style>
