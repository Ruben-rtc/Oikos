<!--
  Fichier     : frontend/src/components/ui/SegmentedControl.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Sélecteur segmenté avec pastille qui glisse (docs/design.md 6.2).
-->

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

defineProps({
  options: { type: Array, required: true }, // [{ valeur, libelle }]
  label: { type: String, required: true }, // lu par les lecteurs d'écran
});
const valeur = defineModel({ type: String, required: true });

const groupe = ref(null);
const pastille = ref({ left: "0px", width: "0px" });

// Placer la pastille sous l'option active
function placer() {
  const actif = groupe.value?.querySelector('[aria-pressed="true"]');
  if (actif) pastille.value = { left: actif.offsetLeft + "px", width: actif.offsetWidth + "px" };
}

// Replacer quand la largeur change (fenêtre, polices chargées)
const observateur = new ResizeObserver(placer);
onMounted(() => observateur.observe(groupe.value));
onBeforeUnmount(() => observateur.disconnect());
watch(valeur, () => nextTick(placer));
</script>

<template>
  <div ref="groupe" class="segments" role="group" :aria-label="label">
    <span class="pastille" :style="pastille"></span>
    <button
      v-for="option in options"
      :key="option.valeur"
      type="button"
      :aria-pressed="option.valeur === valeur"
      @click="valeur = option.valeur"
    >
      {{ option.libelle }}
    </button>
  </div>
</template>

<style scoped>
.segments {
  position: relative;
  display: inline-flex;
  padding: 3px;
  border-radius: var(--radius-lg);
  background: var(--seg-bg);
}
.pastille {
  position: absolute;
  top: 3px;
  bottom: 3px;
  border-radius: 9px;
  background: var(--knob);
  transition: left var(--duration-base) var(--ease), width var(--duration-base) var(--ease);
}
button {
  position: relative;
  z-index: 1;
  min-height: 44px;
  padding: 0 14px;
  border: 0;
  border-radius: 9px;
  background: none;
  color: var(--mute);
  font: 600 13px/1 var(--font-sans);
  cursor: pointer;
  transition: color 0.3s;
}
button[aria-pressed="true"] {
  color: var(--knob-text);
}
@media (max-width: 719px) {
  .segments {
    display: flex;
    width: 100%;
  }
  button {
    flex: 1;
    padding: 0 var(--space-2);
  }
}
</style>
