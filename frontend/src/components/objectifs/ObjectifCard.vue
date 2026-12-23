<!--
  Fichier     : frontend/src/components/objectifs/ObjectifCard.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Tuile héros d'un objectif : année d'achat en dégradé et sélecteur de scénario (docs/design.md 6.4).
-->

<script setup>
import { computed } from "vue";
import BaseCard from "../ui/BaseCard.vue";
import SegmentedControl from "../ui/SegmentedControl.vue";
import { SCENARIOS } from "../../utils/constants";
import { formatMontantArrondi, formatPourcent } from "../../utils/format";

const props = defineProps({
  objectif: { type: Object, required: true },
  projection: { type: Object, required: true }, // réponse de GET /objectifs/:id/projection
});
const scenario = defineModel("scenario", { type: String, required: true });

const choisi = computed(() => props.projection.scenarios[scenario.value]);
// L'année où les deux règles sont remplies ; à défaut, celle où les fonds propres sont réunis
const annee = computed(() => choisi.value.purchase_year ?? choisi.value.equity_year);
const attente = computed(() => annee.value - props.projection.start_year);
</script>

<template>
  <BaseCard :label="objectif.label" couleur="var(--orange)" class="heros">
    <div class="haut">
      <p class="h2">
        <template v-if="annee === null">Pas encore à portée</template>
        <template v-else-if="choisi.purchase_year">Tu peux acheter ce bien <span class="serif">en</span></template>
        <template v-else>Tes fonds propres seront réunis <span class="serif">en</span></template>
      </p>
      <span class="chip num">{{ formatMontantArrondi(objectif.price) }}</span>
    </div>

    <p class="annee grad">{{ annee ?? "30+" }}</p>

    <div class="bas">
      <div class="phrases">
        <p v-if="attente === 0">Les 20 % de fonds propres sont <b>déjà réunis</b>.</p>
        <p v-else-if="annee !== null">
          Dans <b>{{ attente }} {{ attente > 1 ? "ans" : "an" }}</b><template v-if="choisi.age">, à <b>{{ choisi.age }} ans</b></template>, avec
          <b>{{ formatMontantArrondi(objectif.monthly_savings) }}</b> par mois à <b>{{ formatPourcent(choisi.rate_percent) }}</b>.
          <template v-if="choisi.third_rule_ok">
            Tes charges théoriques : <b>{{ formatPourcent(choisi.income_share_percent) }}</b> de ton revenu brut, sous le tiers.
          </template>
        </p>
        <!-- Explication de l'API : seuil jamais atteint, règle du tiers, retraite -->
        <p v-if="choisi.message" class="alert attention">{{ choisi.message }}.</p>
      </div>
      <SegmentedControl v-model="scenario" :options="SCENARIOS" label="Scénario de rendement" />
    </div>
  </BaseCard>
</template>

<style scoped>
.heros {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.haut,
.bas {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4) var(--space-6);
  flex-wrap: wrap;
}
.haut {
  align-items: flex-start;
  margin-top: 14px;
}
.bas {
  align-items: flex-end;
}
.phrases {
  max-width: 28em;
  color: var(--mute);
}
.phrases .alert {
  margin-top: var(--space-3);
}
.bas b {
  font-weight: 600;
  color: var(--text);
}
.h2 .serif {
  font-size: 1.15em;
  color: var(--orange-ink);
}
.annee {
  margin: var(--space-8) 0 var(--space-6);
  /* L'année suit la largeur de la fenêtre, sans jamais déborder de la tuile */
  font: 900 clamp(84px, 17.5vw, 216px) / 0.9 var(--font-display);
  letter-spacing: -0.07em;
  font-variant-numeric: tabular-nums;
}
@media (min-width: 1080px) {
  .annee {
    font-size: clamp(150px, 15.5vw, 216px);
  }
}
</style>
