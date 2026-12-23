<!--
  Fichier     : frontend/src/components/ui/EmptyState.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : État vide : phrase d'explication + action (docs/design.md 6.8).
-->

<script setup>
import BaseButton from "./BaseButton.vue";

defineProps({
  message: { type: String, required: true },
  actionLabel: { type: String, default: "" },
});
const emit = defineEmits(["action"]);
</script>

<template>
  <div class="vide">
    <p>{{ message }}</p>
    <BaseButton v-if="actionLabel" variant="secondaire" @click="emit('action')">{{ actionLabel }}</BaseButton>
  </div>
</template>

<style scoped>
.vide {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-5) 0 0;
  color: var(--mute);
}
p {
  max-width: 34em;
}
</style>
