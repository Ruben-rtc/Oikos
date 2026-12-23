<!--
  Fichier     : frontend/src/components/ui/BaseButton.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Bouton : variantes principal, secondaire, discret, danger (docs/design.md 6.1).
-->

<script setup>
defineProps({
  variant: { type: String, default: "principal" }, // principal, secondaire, discret, discret-danger, danger
  type: { type: String, default: "button" },
  disabled: { type: Boolean, default: false },
});
</script>

<template>
  <button :type="type" :disabled="disabled" class="bouton" :class="variant">
    <slot />
  </button>
</template>

<style scoped>
.bouton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--text);
  font: 600 14px/1.2 var(--font-sans);
  cursor: pointer;
  transition: filter var(--duration-fast), background var(--duration-fast), opacity var(--duration-fast), border-color var(--duration-fast);
}
.bouton:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.principal {
  background: var(--action);
  color: var(--on-action);
}
.principal:hover:not(:disabled) {
  opacity: 0.88;
}
.secondaire {
  background: var(--soft);
}
.secondaire:hover:not(:disabled) {
  border-color: var(--line-2);
}
.discret,
.discret-danger {
  min-height: 44px;
  padding: 0 14px;
  color: var(--text);
}
/* Supprimer : discret dans une liste, rouge au survol */
.discret-danger {
  color: var(--mute);
}
.discret-danger:hover:not(:disabled) {
  color: var(--alerte-ink);
}
.discret:hover:not(:disabled),
.discret-danger:hover:not(:disabled) {
  background: var(--soft);
}
.danger {
  background: var(--alerte);
  color: var(--on-alerte);
}
.danger:hover:not(:disabled) {
  filter: brightness(0.92);
}
</style>
