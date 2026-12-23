<!--
  Fichier     : frontend/src/components/charts/ProjectionChart.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Projection avec les 3 placements : le placement choisi en couleur, avec sa fourchette de rendement, seuil des 20 % (docs/design.md 7.3).
-->

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { PLACEMENTS } from "../../utils/constants";
import { formatAbrege, formatMontantArrondi } from "../../utils/format";

const props = defineProps({
  projection: { type: Object, required: true }, // réponse de GET /objectifs/:id/projection
  placement: { type: String, required: true }, // compte, obligations ou actions
});

/* Taille : le SVG suit la largeur réelle de la tuile, pour garder un texte lisible sur mobile */
const cadre = ref(null);
const W = ref(700);
const H = 280;
const MARGE = { gauche: 44, droite: 84, haut: 40, bas: 30 };
const observateur = new ResizeObserver(([entree]) => (W.value = Math.max(280, entree.contentRect.width)));
onMounted(() => observateur.observe(cadre.value));
onBeforeUnmount(() => observateur.disconnect());

// Rendement moyen de chaque placement
const moyenne = (valeur) => props.projection.investments[valeur].middle;

/* Période : jusqu'à 3 ans après l'année d'atteinte du placement choisi (entre 8 et 30 ans) */
const nbAnnees = computed(() => {
  const { equity_year } = moyenne(props.placement);
  return equity_year === null ? 30 : Math.min(30, Math.max(8, equity_year - props.projection.start_year + 3));
});

/* Échelle verticale : un pas « rond » (1, 2, 2.5 ou 5 × 10ⁿ) */
const maxValeur = computed(() =>
  Math.max(
    props.projection.equity_target * 1.1,
    props.projection.investments[props.placement].high.series[nbAnnees.value].savings,
    ...PLACEMENTS.map((p) => moyenne(p.valeur).series[nbAnnees.value].savings),
  ),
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

/* Courbes, avec le nom du placement au bout de chaque ligne */
const courbes = computed(() => {
  const lignes = PLACEMENTS.map((s) => {
    const serie = moyenne(s.valeur).series.slice(0, nbAnnees.value + 1);
    return {
      ...s,
      actif: s.valeur === props.placement,
      trace: serie.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.savings).toFixed(1)}`).join(" "),
      yNom: y(serie.at(-1).savings) + 4,
    };
  });
  // Écarter les noms trop proches (du plus haut au plus bas)
  const tri = [...lignes].sort((a, b) => a.yNom - b.yNom);
  for (let i = 1; i < tri.length; i++) tri[i].yNom = Math.max(tri[i].yNom, tri[i - 1].yNom + 15);
  // Le placement choisi est dessiné en dernier, donc au-dessus
  return lignes.sort((a, b) => a.actif - b.actif);
});

const choisi = computed(() => moyenne(props.placement));

/* Bande entre le rendement le plus bas et le plus haut du placement choisi */
const bande = computed(() => {
  const { low, high } = props.projection.investments[props.placement];
  const points = (p) => p.series.slice(0, nbAnnees.value + 1).map((l, i) => `${x(i).toFixed(1)},${y(l.savings).toFixed(1)}`);
  return `M${points(high).join(" L")} L${points(low).reverse().join(" L")} Z`;
});

/* Point et pastille de l'année d'atteinte */
const atteinte = computed(() => {
  if (choisi.value.equity_year === null) return null;
  const i = choisi.value.equity_year - props.projection.start_year;
  return { x: x(i), y: y(choisi.value.series[i].savings), annee: choisi.value.equity_year };
});

const resume = computed(() => {
  const annees = PLACEMENTS.map((s) => `${s.libelle.toLowerCase()} : ${moyenne(s.valeur).equity_year ?? "pas en 30 ans"}`);
  return `Épargne projetée. Seuil de ${formatMontantArrondi(props.projection.equity_target)} atteint selon le placement, ${annees.join(", ")}.`;
});
</script>

<template>
  <div ref="cadre" class="cadre">
    <svg :viewBox="`0 0 ${W} ${H}`" :height="H" role="img" :aria-label="resume">
      <!-- Quadrillage horizontal et axes -->
      <g v-for="v in graduations" :key="v">
        <line :x1="MARGE.gauche" :x2="W - MARGE.droite" :y1="y(v)" :y2="y(v)" stroke="var(--grid)" />
        <text :x="MARGE.gauche - 10" :y="y(v) + 4" text-anchor="end" class="axe">{{ formatAbrege(v) }}</text>
      </g>
      <text v-for="i in anneesAxe" :key="'a' + i" :x="x(i)" :y="H - 8" text-anchor="middle" class="axe">{{ projection.start_year + i }}</text>

      <path :d="bande" fill="var(--epargne)" fill-opacity="0.2" />

      <!-- Seuil des 20 % -->
      <line :x1="MARGE.gauche" :x2="W - MARGE.droite" :y1="y(projection.equity_target)" :y2="y(projection.equity_target)" class="seuil" />
      <text :x="MARGE.gauche + 8" :y="y(projection.equity_target) - 8" class="nom-seuil">{{ formatAbrege(projection.equity_target) }}{{ W < 480 ? "" : " à réunir (20 % du prix)" }}</text>

      <!-- Une courbe par placement (rendement moyen) -->
      <g v-for="c in courbes" :key="c.valeur">
        <path :d="c.trace" class="courbe" :class="{ actif: c.actif }" />
        <text :x="W - MARGE.droite + 10" :y="c.yNom" class="nom" :class="{ actif: c.actif }">{{ c.libelle }}</text>
      </g>

      <g v-if="atteinte">
        <circle :cx="atteinte.x" :cy="atteinte.y" r="5" class="point" />
        <rect :x="atteinte.x - 30" :y="atteinte.y - 42" width="60" height="26" rx="6" fill="var(--epargne)" />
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
  stroke: var(--text);
  stroke-width: 1;
}
.nom-seuil {
  font-size: 11px;
  font-weight: 600;
  fill: var(--text);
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
  stroke: var(--epargne-ink);
  stroke-width: 2.5;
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
  fill: var(--epargne);
  stroke: var(--epargne-ink);
  stroke-width: 2.5;
}
.annee {
  font-size: 13px;
  font-weight: 700;
  fill: var(--on-epargne);
}
</style>
