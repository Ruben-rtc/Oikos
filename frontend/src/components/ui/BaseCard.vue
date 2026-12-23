<!--
  Fichier     : frontend/src/components/ui/BaseCard.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Tuile compacte avec étiquette et point de couleur (docs/design.md 6.4).
-->

<script setup>
defineProps({
  label: { type: String, default: "" },
  couleur: { type: String, default: "" }, // point de couleur : seulement pour un type (besoin, envie) ou une erreur
  delai: { type: Number, default: 0 }, // décalage de l'apparition, en ms
});
</script>

<template>
  <section class="tuile rise" :style="{ animationDelay: delai + 'ms' }" :aria-label="label || undefined">
    <p v-if="label" class="label"><span v-if="couleur" class="sw" :style="{ background: couleur }"></span>{{ label }}</p>
    <slot />
  </section>
</template>

<style scoped>
.tuile {
  position: relative;
  min-width: 0; /* laisse la tuile rétrécir dans la grille */
  padding: var(--space-5);
  border-radius: var(--radius-xl);
  background: var(--tile-bg);
  border: 1px solid var(--stroke);
}
@media (max-width: 719px) {
  .tuile {
    padding: var(--space-4);
  }
}
</style>
