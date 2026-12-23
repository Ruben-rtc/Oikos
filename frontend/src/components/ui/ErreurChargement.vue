<!--
  Fichier     : frontend/src/components/ui/ErreurChargement.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Tuile d'erreur : message humain et bouton « Réessayer » (docs/design.md 6.8).
-->

<script setup>
import BaseCard from "./BaseCard.vue";
import EmptyState from "./EmptyState.vue";

defineProps({ message: { type: String, required: true } });
const emit = defineEmits(["reessayer"]);
</script>

<template>
  <BaseCard label="Un problème est survenu" couleur="var(--red)" role="alert">
    <EmptyState :message="message" action-label="Réessayer" @action="emit('reessayer')" />
  </BaseCard>
</template>
