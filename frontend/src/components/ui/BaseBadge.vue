<!--
  Fichier     : frontend/src/components/ui/BaseBadge.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Badge pilule : en retard (rouge), ou information neutre (bientôt dû, objectif principal) (docs/design.md 6.5).
-->

<script setup>
defineProps({
  couleur: { type: String, default: "neutre" }, // neutre ou rouge
});
</script>

<template>
  <span class="badge" :class="couleur"><slot /></span>
</template>

<style scoped>
.badge {
  display: inline-block;
  padding: 4px 7px;
  border-radius: 6px;
  font: 600 12px/1.1 var(--font-sans);
  white-space: nowrap;
}
.neutre {
  background: var(--knob);
  color: var(--knob-text);
}
.rouge {
  background: var(--alerte);
  color: var(--on-alerte);
}
</style>
