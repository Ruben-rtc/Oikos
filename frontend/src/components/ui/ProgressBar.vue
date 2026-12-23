<!--
  Fichier     : frontend/src/components/ui/ProgressBar.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Barre de progression avec repère « idéal » et valeur écrite (docs/design.md 6.6).
-->

<script setup>
import { computed } from "vue";
import { formatPourcent } from "../../utils/format";

const props = defineProps({
  libelle: { type: String, required: true },
  valeur: { type: Number, required: true }, // en %, peut dépasser 100 ou être négatif
  ideal: { type: Number, default: null },
  couleur: { type: String, default: "var(--orange)" },
});
// La barre reste entre 0 et 100 ; le texte, lui, donne la vraie valeur
const largeur = computed(() => Math.min(100, Math.max(0, props.valeur)));
</script>

<template>
  <div>
    <div class="haut num">
      <b>{{ libelle }}</b>
      <span><strong>{{ formatPourcent(valeur) }}</strong><template v-if="ideal !== null"> idéal {{ ideal }}</template></span>
    </div>
    <div
      class="piste"
      role="progressbar"
      :aria-label="libelle"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="Math.round(largeur)"
      :aria-valuetext="formatPourcent(valeur) + (ideal !== null ? `, idéal ${ideal} %` : '')"
    >
      <div class="plein" :style="{ width: largeur + '%', background: couleur }"></div>
      <span v-if="ideal !== null" class="repere" :style="{ left: ideal + '%' }"></span>
    </div>
  </div>
</template>

<style scoped>
.haut {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: var(--space-2);
}
.haut b {
  font-weight: 600;
}
.haut span {
  font-size: 14px;
  color: var(--mute);
}
.haut strong {
  margin-right: 6px;
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
}
.piste {
  position: relative;
  height: 14px;
  border-radius: var(--radius-full);
  background: var(--track);
}
.plein {
  height: 100%;
  border-radius: var(--radius-full);
  animation: remplir 1.2s var(--ease) both;
}
@keyframes remplir {
  from {
    width: 0;
  }
}
.repere {
  position: absolute;
  top: -5px;
  bottom: -5px;
  width: 2px;
  border-radius: 2px;
  background: var(--text);
}
</style>
