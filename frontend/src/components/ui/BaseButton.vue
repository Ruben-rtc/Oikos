<!--
  Fichier     : frontend/src/components/ui/BaseButton.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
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
  min-height: 48px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--text);
  font: 700 15px/1.2 var(--font-sans);
  cursor: pointer;
  transition: filter var(--duration-fast), background var(--duration-fast), border-color var(--duration-fast);
}
.bouton:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.principal {
  background: var(--orange);
  color: var(--on-accent);
}
.principal:hover:not(:disabled) {
  filter: brightness(1.08);
}
.secondaire {
  background: var(--soft);
  border-color: var(--stroke);
}
.secondaire:hover:not(:disabled) {
  border-color: var(--line-2);
}
.discret,
.discret-danger {
  min-height: 44px;
  padding: 0 14px;
  color: var(--orange-ink);
}
/* Supprimer : le rouge prévient avant le clic */
.discret-danger {
  color: var(--red-ink);
}
.discret:hover:not(:disabled),
.discret-danger:hover:not(:disabled) {
  background: var(--soft);
}
.danger {
  background: var(--red);
  color: var(--on-red);
}
.danger:hover:not(:disabled) {
  filter: brightness(0.92);
}
</style>
