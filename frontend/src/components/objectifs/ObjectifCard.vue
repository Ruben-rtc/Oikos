<!--
  Fichier     : frontend/src/components/objectifs/ObjectifCard.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Tuile héros d'un objectif : année d'achat en grand et choix du placement de l'épargne (docs/design.md 6.4).
-->

<script setup>
import { computed } from "vue";
import BaseCard from "../ui/BaseCard.vue";
import SegmentedControl from "../ui/SegmentedControl.vue";
import { PLACEMENTS } from "../../utils/constants";
import { formatMontantArrondi, formatPourcent } from "../../utils/format";

const props = defineProps({
  objectif: { type: Object, required: true },
  titre: { type: String, default: "" }, // remplace le nom du bien quand la page l’affiche déjà
  projection: { type: Object, required: true }, // réponse de GET /objectifs/:id/projection
});
const placement = defineModel("placement", { type: String, required: true });

const details = computed(() => PLACEMENTS.find((p) => p.valeur === placement.value));
const rendements = computed(() => props.projection.investments[placement.value]);
const choisi = computed(() => rendements.value.middle);

// L'année où les deux règles sont remplies ; à défaut, celle où les fonds propres sont réunis
const anneeDe = (projection) => projection.purchase_year ?? projection.equity_year;
const annee = computed(() => anneeDe(choisi.value));

// « 3 à 5 % » et « entre 2030 et 2031 » : le rendement réel n'est pas connu d'avance
const taux = computed(() => {
  const { low, high } = rendements.value;
  return low.rate_percent === high.rate_percent
    ? formatPourcent(low.rate_percent)
    : `${low.rate_percent} à ${formatPourcent(high.rate_percent)}`;
});
const fourchette = computed(() => {
  const [tot, tard] = [anneeDe(rendements.value.high), anneeDe(rendements.value.low)];
  if (tot === tard || tot === null) return "";
  return tard === null ? `au plus tôt en ${tot}` : `entre ${tot} et ${tard}`;
});
const attente = computed(() => annee.value - props.projection.start_year);
</script>

<template>
  <BaseCard :label="titre || objectif.label" class="heros">
    <div class="haut">
      <p class="h2">
        <template v-if="annee === null">Pas encore à portée</template>
        <template v-else-if="choisi.purchase_year">Tu peux acheter ce bien <span class="serif">en</span></template>
        <template v-else>Tes fonds propres seront réunis <span class="serif">en</span></template>
      </p>
      <span class="chip num">{{ formatMontantArrondi(objectif.price) }}</span>
    </div>

    <p class="annee">{{ annee ?? "30+" }}</p>

    <div class="bas">
      <div class="phrases">
        <p v-if="attente === 0">Les 20 % de fonds propres sont <b>déjà réunis</b>.</p>
        <p v-else-if="annee !== null">
          C’est dans <b>{{ attente }} {{ attente > 1 ? "ans" : "an" }}</b><template v-if="choisi.age">, tu auras <b>{{ choisi.age }} ans</b></template>. Pour y
          arriver, épargne <b>{{ formatMontantArrondi(objectif.monthly_savings) }} par mois</b> {{ details.avec }}.
        </p>
        <p v-if="choisi.third_rule_ok">
          Règle de la banque respectée : le logement prendrait <b>{{ formatPourcent(choisi.income_share_percent) }}</b> de ton revenu brut, le maximum est 33 %.
        </p>
        <!-- Explication de l'API : seuil jamais atteint, règle du tiers, retraite -->
        <p v-if="choisi.message" class="alert attention">{{ choisi.message }}.</p>
      </div>
      <div class="placement">
        <p>Où places-tu ton épargne ?</p>
        <SegmentedControl v-model="placement" :options="PLACEMENTS" label="Placement de l’épargne" />
        <p class="conseil">
          <b>{{ taux }} par an<template v-if="fourchette">, {{ fourchette }}</template>.</b> {{ details.conseil }}
        </p>
      </div>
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
  margin-top: var(--space-3);
}
.bas {
  align-items: flex-end;
}
.phrases {
  max-width: 28em;
  font-size: 15px;
  color: var(--mute);
}
.placement {
  max-width: 340px;
  font-size: 13px;
  color: var(--mute);
}
.placement .segments {
  margin: var(--space-2) 0;
}
.phrases p + p {
  margin-top: var(--space-2);
}
.phrases .alert {
  margin-top: var(--space-3);
}
.bas b {
  font-weight: 600;
  color: var(--text);
}
.h2 .serif {
  font-size: 1.2em;
}
.annee {
  margin: var(--space-3) 0 var(--space-4);
  font: 700 clamp(80px, 9vw, 116px) / 0.95 var(--font-title);
  letter-spacing: -0.04em;
}
</style>
