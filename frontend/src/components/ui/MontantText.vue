<!--
  Fichier     : frontend/src/components/ui/MontantText.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Affiche un montant signé et formaté (docs/design.md 3.4).
-->

<script setup>
import { computed } from "vue";
import { formatMontant } from "../../utils/format";

const props = defineProps({
  valeur: { type: Number, required: true },
  signe: { type: String, default: null }, // "depense" (−), "gain" (+) ou rien
  devise: { type: Boolean, default: true },
});
const texte = computed(() => formatMontant(props.valeur, { signe: props.signe, devise: props.devise }));
</script>

<template>
  <!-- Une dépense reste en couleur de texte : ce n'est pas une alerte -->
  <span class="num montant" :class="{ gain: signe === 'gain' }">{{ texte }}</span>
</template>

<style scoped>
.montant {
  white-space: nowrap;
}
.gain {
  color: var(--blue-ink);
}
</style>
