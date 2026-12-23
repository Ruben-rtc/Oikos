<!--
  Fichier     : frontend/src/components/charts/MensuelBars.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Sorties réelles des 12 prochains mois (besoins + envies) et moyenne lissée (docs/design.md 7.1).
-->

<script setup>
import { computed } from "vue";
import { formatMontant } from "../../utils/format";

const props = defineProps({
  mois: { type: Array, required: true }, // 12 × { annee, mois, total, besoins, envies }
  moyenne: { type: Number, required: true }, // coût mensuel lissé
});

const INITIALES = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const NOMS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

// Le haut du graphique : un peu plus que la plus grande valeur
const maximum = computed(() => Math.max(props.moyenne, ...props.mois.map((m) => m.total)) * 1.15 || 1);
const hauteur = (valeur) => (valeur / maximum.value) * 100 + "%";

// La conclusion du graphique, pour les lecteurs d'écran
const resume = computed(() => {
  const plusCher = props.mois.reduce((a, b) => (b.total > a.total ? b : a));
  return `Sorties des 12 prochains mois. Moyenne : ${formatMontant(props.moyenne)}. Mois le plus cher : ${NOMS[plusCher.mois - 1]} ${plusCher.annee}, ${formatMontant(plusCher.total)}.`;
});
</script>

<template>
  <div class="barres" role="img" :aria-label="resume">
    <div
      v-for="(m, i) in mois"
      :key="m.annee + '-' + m.mois"
      class="barre"
      :style="{ height: hauteur(m.total), animationDelay: 300 + i * 40 + 'ms' }"
      :title="`${NOMS[m.mois - 1]} ${m.annee} : ${formatMontant(m.total)} (besoins ${formatMontant(m.besoins)}, envies ${formatMontant(m.envies)})`"
    >
      <i v-if="m.envies" class="envies" :style="{ flexGrow: m.envies }"></i>
      <i v-if="m.besoins" class="besoins" :style="{ flexGrow: m.besoins }"></i>
      <span>{{ INITIALES[m.mois - 1] }}</span>
    </div>
    <div class="moyenne" :style="{ bottom: hauteur(moyenne) }"><em>moyenne</em></div>
  </div>
</template>

<style scoped>
.barres {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  align-items: end;
  gap: 6px;
  flex: 1;
  min-height: 120px;
  margin: 28px 0 22px;
}
.barre {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transform-origin: bottom;
  animation: pousser 1s var(--ease) both;
}
.barre i {
  flex-basis: 0;
  border-radius: var(--radius-sm);
}
.besoins {
  background: var(--besoin);
}
.envies {
  background: var(--envie);
}
.barre span {
  position: absolute;
  right: 0;
  bottom: -22px;
  left: 0;
  text-align: center;
  font: 500 11px/1 var(--font-num);
  color: var(--dim);
}
@keyframes pousser {
  from {
    transform: scaleY(0);
  }
}
.moyenne {
  position: absolute;
  right: -4px;
  left: -4px;
  border-top: 1.5px dashed var(--text);
  pointer-events: none;
}
.moyenne em {
  position: absolute;
  top: -28px;
  right: 0;
  padding: 5px 7px;
  border-radius: 6px;
  background: var(--knob);
  color: var(--knob-text);
  font: 600 12px/1 var(--font-num);
}
@media (max-width: 719px) {
  .barres {
    gap: var(--space-1);
  }
}
</style>
