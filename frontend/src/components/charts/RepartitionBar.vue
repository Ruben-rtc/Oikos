<!--
  Fichier     : frontend/src/components/charts/RepartitionBar.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Trois barres 50/30/20 avec repères « idéal » (docs/design.md 7.2).
-->

<script setup>
import ProgressBar from "../ui/ProgressBar.vue";

defineProps({ repartition: { type: Object, required: true } }); // réponse de GET /budget/repartition
</script>

<template>
  <div class="barres">
    <ProgressBar libelle="Besoins" :valeur="repartition.needs.percent" :ideal="repartition.needs.ideal_percent" couleur="var(--besoin)" />
    <ProgressBar libelle="Envies" :valeur="repartition.wants.percent" :ideal="repartition.wants.ideal_percent" couleur="var(--envie)" />
    <ProgressBar libelle="Épargne" :valeur="repartition.savings.percent" :ideal="repartition.savings.ideal_percent" couleur="var(--epargne)" />
    <p v-if="repartition.warning" class="alert attention">{{ repartition.warning }}</p>
  </div>
</template>

<style scoped>
.barres {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  gap: var(--space-5);
  height: calc(100% - 37px); /* le reste de la tuile, sous l'étiquette */
  margin-top: var(--space-5);
}
</style>
