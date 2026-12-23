<!--
  Fichier     : frontend/src/components/ui/BaseBadge.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Badge pilule : en retard (rouge), bientôt dû (ambre), objectif principal (orange) (docs/design.md 6.5).
-->

<script setup>
defineProps({
  couleur: { type: String, default: "ambre" }, // rouge, ambre, orange
});
</script>

<template>
  <span class="badge" :class="couleur"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 5px 8px;
  border-radius: var(--radius-full);
  font: 700 11px/1 var(--font-sans);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--on-accent);
}
.ambre {
  background: var(--amber);
}
.orange {
  background: var(--orange);
}
.rouge {
  background: var(--red);
  color: var(--on-red);
}
</style>
