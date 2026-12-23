<!--
  Fichier     : frontend/src/components/objectifs/ObjectifRing.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Anneau des fonds propres réunis, en dégradé bleu (docs/design.md 6.6).
-->

<script setup>
import { computed, onMounted, ref } from "vue";
import { formatMontantArrondi } from "../../utils/format";

const props = defineProps({
  epargne: { type: Number, required: true },
  cible: { type: Number, required: true }, // 20 % du prix
});

// Part des fonds propres déjà réunie, 100 % au maximum
const pourcentage = computed(() => Math.min(100, (props.epargne / props.cible) * 100));

const RAYON = 84;
const CIRCONFERENCE = 2 * Math.PI * RAYON;

// L'arc part de 0 puis se remplit (transition CSS)
const pret = ref(false);
onMounted(() => requestAnimationFrame(() => (pret.value = true)));
const reste = computed(() => (pret.value ? CIRCONFERENCE * (1 - pourcentage.value / 100) : CIRCONFERENCE));
</script>

<template>
  <div class="bloc">
    <div class="anneau">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="degrade-anneau" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="var(--ring-a)" />
            <stop offset="1" stop-color="var(--ring-b)" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" :r="RAYON" fill="none" stroke="var(--track)" stroke-width="16" />
        <!-- À 0 %, pas d'arc : son bout arrondi ferait un point -->
        <circle
          v-if="pourcentage > 0"
          class="arc"
          cx="100"
          cy="100"
          :r="RAYON"
          fill="none"
          stroke="url(#degrade-anneau)"
          stroke-width="16"
          stroke-linecap="round"
          :stroke-dasharray="CIRCONFERENCE"
          :stroke-dashoffset="reste"
        />
      </svg>
      <div class="valeur">
        <p><strong>{{ Math.round(pourcentage) }}<small>%</small></strong><span>des fonds propres</span></p>
      </div>
    </div>
    <div class="pied num">
      <p><span>Épargné</span><b>{{ formatMontantArrondi(epargne) }}</b></p>
      <p class="droite"><span>20 % du prix</span><b>{{ formatMontantArrondi(cible) }}</b></p>
    </div>
  </div>
</template>

<style scoped>
.bloc {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
}
.anneau {
  position: relative;
  width: 100%;
  max-width: 250px;
  aspect-ratio: 1;
  margin: var(--space-5) auto 0;
}
svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}
.arc {
  transition: stroke-dashoffset 1.6s var(--ease);
}
.valeur {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  text-align: center;
}
strong {
  display: block;
  font: 800 56px/1.1 var(--font-display);
  letter-spacing: -0.06em;
}
strong small {
  font-size: 0.45em;
  letter-spacing: 0;
  color: var(--blue-ink);
}
span {
  font-size: 14px;
  color: var(--mute);
}
.pied {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.pied p {
  display: flex;
  flex-direction: column;
}
.pied b {
  font-size: 17px;
  font-weight: 600;
}
.droite {
  text-align: right;
}
</style>
