<!--
  Fichier     : frontend/src/components/objectifs/ObjectifRing.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Anneau des fonds propres réunis, en vert (docs/design.md 6.6).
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
  <div class="fonds">
    <div class="anneau">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" :r="RAYON" fill="none" stroke="var(--track)" stroke-width="15" />
        <!-- À 0 %, pas d'arc : son bout arrondi ferait un point -->
        <circle
          v-if="pourcentage > 0"
          class="arc"
          cx="100"
          cy="100"
          :r="RAYON"
          fill="none"
          stroke="var(--epargne)"
          stroke-width="15"
          stroke-linecap="round"
          :stroke-dasharray="CIRCONFERENCE"
          :stroke-dashoffset="reste"
        />
      </svg>
      <div class="valeur">
        <p><strong>{{ Math.round(pourcentage) }}<small>%</small></strong><span>réunis</span></p>
      </div>
    </div>
    <div class="pied num">
      <p><span>Déjà épargné</span><b>{{ formatMontantArrondi(epargne) }}</b></p>
      <p class="droite"><span>Il faut (20 %)</span><b>{{ formatMontantArrondi(cible) }}</b></p>
    </div>
  </div>
</template>

<style scoped>
.fonds {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
  flex: 1;
}
.anneau {
  position: relative;
  width: 168px;
  height: 168px;
  margin: var(--space-4) auto 0;
}
svg {
  position: absolute;
  inset: 0;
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
  font: 700 40px/1.1 var(--font-title);
  letter-spacing: -0.03em;
}
strong small {
  font-size: 0.5em;
  letter-spacing: 0;
  color: var(--epargne-ink);
}
span {
  font-size: 13px;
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
  font-size: 15px;
  font-weight: 600;
}
.droite {
  text-align: right;
}
</style>
