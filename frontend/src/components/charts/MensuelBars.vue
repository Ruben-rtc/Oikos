<!--
  Fichier     : frontend/src/components/charts/MensuelBars.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Sorties réelles des 12 prochains mois et moyenne lissée (docs/design.md 7.1).
-->

<script setup>
import { computed } from "vue";
import { formatMontant } from "../../utils/format";

const props = defineProps({
  mois: { type: Array, required: true }, // 12 × { annee, mois, total }
  moyenne: { type: Number, required: true }, // coût mensuel lissé
});

const INITIALES = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const NOMS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

// Le haut du graphique : un peu plus que la plus grande valeur
const maximum = computed(() => Math.max(props.moyenne, ...props.mois.map((m) => m.total)) * 1.15 || 1);
const hauteur = (valeur) => (valeur / maximum.value) * 100 + "%";
// Un pic : plus de 10 % au-dessus de la moyenne
const estPic = (total) => total > props.moyenne * 1.1;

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
      :class="{ pic: estPic(m.total) }"
      :style="{ height: hauteur(m.total), animationDelay: 300 + i * 40 + 'ms' }"
      :title="`${NOMS[m.mois - 1]} ${m.annee} : ${formatMontant(m.total)}`"
    >
      <span>{{ INITIALES[m.mois - 1] }}</span>
    </div>
    <div class="moyenne" :style="{ bottom: hauteur(moyenne) }"><em>moyenne lissée</em></div>
  </div>
</template>

<style scoped>
.barres {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  align-items: end;
  gap: var(--space-2);
  height: 150px;
  margin: var(--space-8) 0 22px;
}
.barre {
  position: relative;
  border-radius: var(--radius-sm) var(--radius-sm) 4px 4px;
  background: var(--bar);
  transform-origin: bottom;
  animation: pousser 1s var(--ease) both;
}
.pic {
  background: linear-gradient(180deg, var(--amber), color-mix(in srgb, var(--amber) 40%, transparent));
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
  border-top: 2px dashed var(--text);
  pointer-events: none;
}
.moyenne em {
  position: absolute;
  top: -30px;
  right: 0;
  padding: 6px 9px;
  border-radius: var(--radius-full);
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
