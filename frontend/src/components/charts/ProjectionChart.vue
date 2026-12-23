<!--
  Fichier     : frontend/src/components/charts/ProjectionChart.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Projection des 3 scénarios : le scénario choisi en couleur, seuil des 20 % (docs/design.md 7.3).
-->

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { SCENARIOS } from "../../utils/constants";
import { formatAbrege, formatMontantArrondi } from "../../utils/format";

const props = defineProps({
  projection: { type: Object, required: true }, // réponse de GET /objectifs/:id/projection
  scenario: { type: String, required: true }, // prudent, realiste ou favorable
});

/* Taille : le SVG suit la largeur réelle de la tuile, pour garder un texte lisible sur mobile */
const cadre = ref(null);
const W = ref(700);
const H = 340;
const MARGE = { gauche: 44, droite: 76, haut: 36, bas: 30 };
const observateur = new ResizeObserver(([entree]) => (W.value = Math.max(280, entree.contentRect.width)));
onMounted(() => observateur.observe(cadre.value));
onBeforeUnmount(() => observateur.disconnect());

/* Période : jusqu'à 3 ans après la dernière année d'atteinte (entre 8 et 30 ans) */
const nbAnnees = computed(() => {
  const durees = SCENARIOS.map(({ valeur }) => {
    const { equity_year, series } = props.projection.scenarios[valeur];
    return equity_year === null ? series.length - 1 : equity_year - props.projection.start_year + 3;
  });
  return Math.min(30, Math.max(8, ...durees));
});

/* Échelle verticale : un pas « rond » (1, 2, 2.5 ou 5 × 10ⁿ) */
const maxValeur = computed(() =>
  Math.max(props.projection.equity_target * 1.1, ...SCENARIOS.map((s) => props.projection.scenarios[s.valeur].series[nbAnnees.value].savings)),
);
const pas = computed(() => {
  const brut = maxValeur.value / 4;
  const puissance = 10 ** Math.floor(Math.log10(brut));
  return [1, 2, 2.5, 5, 10].find((n) => n * puissance >= brut) * puissance;
});
// Autant de lignes que nécessaire pour contenir la plus haute courbe
const nbPas = computed(() => Math.ceil(maxValeur.value / pas.value));
const graduations = computed(() => Array.from({ length: nbPas.value + 1 }, (_, n) => n * pas.value));

const x = (i) => MARGE.gauche + (i * (W.value - MARGE.gauche - MARGE.droite)) / nbAnnees.value;
const y = (v) => H - MARGE.bas - (v / (nbPas.value * pas.value)) * (H - MARGE.haut - MARGE.bas);

const pasAnnees = computed(() => (nbAnnees.value > 12 || W.value < 480 ? 5 : 2));
const anneesAxe = computed(() => {
  const liste = [];
  for (let i = 0; i <= nbAnnees.value; i += pasAnnees.value) liste.push(i);
  return liste;
});

/* Courbes, avec le nom du scénario au bout de chaque ligne */
const courbes = computed(() => {
  const lignes = SCENARIOS.map((s) => {
    const serie = props.projection.scenarios[s.valeur].series.slice(0, nbAnnees.value + 1);
    return {
      ...s,
      actif: s.valeur === props.scenario,
      trace: serie.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.savings).toFixed(1)}`).join(" "),
      yNom: y(serie.at(-1).savings) + 4,
    };
  });
  // Écarter les noms trop proches (du plus haut au plus bas)
  const tri = [...lignes].sort((a, b) => a.yNom - b.yNom);
  for (let i = 1; i < tri.length; i++) tri[i].yNom = Math.max(tri[i].yNom, tri[i - 1].yNom + 15);
  // Le scénario choisi est dessiné en dernier, donc au-dessus
  return lignes.sort((a, b) => a.actif - b.actif);
});

const choisi = computed(() => props.projection.scenarios[props.scenario]);
const aire = computed(() => `${courbes.value.at(-1).trace} L${x(nbAnnees.value)},${y(0)} L${x(0)},${y(0)} Z`);

/* Point et pastille de l'année d'atteinte */
const atteinte = computed(() => {
  if (choisi.value.equity_year === null) return null;
  const i = choisi.value.equity_year - props.projection.start_year;
  return { x: x(i), y: y(choisi.value.series[i].savings), annee: choisi.value.equity_year };
});

const resume = computed(() => {
  const annees = SCENARIOS.map((s) => `${s.libelle.toLowerCase()} : ${props.projection.scenarios[s.valeur].equity_year ?? "pas en 30 ans"}`);
  return `Épargne projetée. Seuil de ${formatMontantArrondi(props.projection.equity_target)} atteint selon le scénario ${annees.join(", ")}.`;
});
</script>

<template>
  <div ref="cadre" class="cadre">
    <svg :viewBox="`0 0 ${W} ${H}`" :height="H" role="img" :aria-label="resume">
      <defs>
        <linearGradient id="aire-projection" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--blue)" stop-opacity="0.35" />
          <stop offset="1" stop-color="var(--blue)" stop-opacity="0" />
        </linearGradient>
      </defs>

      <!-- Quadrillage horizontal et axes -->
      <g v-for="v in graduations" :key="v">
        <line :x1="MARGE.gauche" :x2="W - MARGE.droite" :y1="y(v)" :y2="y(v)" stroke="var(--grid)" />
        <text :x="MARGE.gauche - 10" :y="y(v) + 4" text-anchor="end" class="axe">{{ formatAbrege(v) }}</text>
      </g>
      <text v-for="i in anneesAxe" :key="'a' + i" :x="x(i)" :y="H - 8" text-anchor="middle" class="axe">{{ projection.start_year + i }}</text>

      <path :d="aire" fill="url(#aire-projection)" />

      <!-- Seuil des 20 % -->
      <line :x1="MARGE.gauche" :x2="W - MARGE.droite" :y1="y(projection.equity_target)" :y2="y(projection.equity_target)" class="seuil" />
      <text :x="MARGE.gauche + 8" :y="y(projection.equity_target) + (W < 480 ? 16 : -8)" class="nom-seuil">20 % du prix · {{ formatAbrege(projection.equity_target) }}</text>

      <!-- Une courbe par scénario -->
      <g v-for="c in courbes" :key="c.valeur">
        <path :d="c.trace" class="courbe" :class="{ actif: c.actif }" />
        <text :x="W - MARGE.droite + 10" :y="c.yNom" class="nom" :class="{ actif: c.actif }">{{ c.libelle }}</text>
      </g>

      <g v-if="atteinte">
        <circle :cx="atteinte.x" :cy="atteinte.y" r="7" class="point" />
        <rect :x="atteinte.x - 30" :y="atteinte.y - 42" width="60" height="26" rx="13" fill="var(--blue)" />
        <text :x="atteinte.x" :y="atteinte.y - 24" text-anchor="middle" class="annee">{{ atteinte.annee }}</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.cadre {
  margin-top: var(--space-4);
}
svg {
  display: block;
  width: 100%;
}
text {
  font-family: var(--font-num);
  font-variant-numeric: tabular-nums;
}
.axe {
  font-size: 11px;
  fill: var(--dim);
}
.seuil {
  stroke: var(--orange-ink);
  stroke-width: 1.5;
  stroke-dasharray: 6 6;
}
.nom-seuil {
  font-size: 11px;
  font-weight: 600;
  fill: var(--orange-ink);
}
.courbe {
  fill: none;
  stroke: var(--line-2);
  stroke-width: 1.5;
  stroke-dasharray: 4 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.courbe.actif {
  stroke: var(--blue-ink);
  stroke-width: 3.5;
  stroke-dasharray: none;
}
.nom {
  font-size: 12px;
  font-weight: 500;
  fill: var(--mute);
}
.nom.actif {
  font-weight: 700;
  fill: var(--text);
}
.point {
  fill: var(--blue);
  stroke: var(--blue-ink);
  stroke-width: 2.5;
}
.annee {
  font-size: 13px;
  font-weight: 700;
  fill: var(--on-accent);
}
</style>
