<!--
  Fichier     : frontend/src/views/ObjectifDetailView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Projection d'un objectif : année d'achat, courbes et tableau année par année.
-->

<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import BaseCard from "../components/ui/BaseCard.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import ObjectifCard from "../components/objectifs/ObjectifCard.vue";
import EpargneCard from "../components/objectifs/EpargneCard.vue";
import ProjectionChart from "../components/charts/ProjectionChart.vue";
import * as objectifService from "../services/objectifService";
import { useObjectifsStore } from "../stores/objectifs";
import { useChargement } from "../utils/chargement";
import { PLACEMENTS } from "../utils/constants";
import { formatMontantArrondi } from "../utils/format";

const route = useRoute();
const objectif = ref(null);
const projection = ref(null);
const { erreur, relancer } = useChargement(async () => {
  const { id } = route.params;
  [objectif.value, projection.value] = await Promise.all([objectifService.getById(id), objectifService.getProjection(id)]);
});

// Le placement choisi change l'année, la courbe et le tableau
const objectifs = useObjectifsStore();

const avec = computed(() => PLACEMENTS.find((p) => p.valeur === objectifs.placement).avec);

// Tableau : jusqu'à l'année d'atteinte (ou 30 ans si le seuil n'est jamais atteint)
const annees = computed(() => {
  const { equity_year, series } = projection.value.investments[objectifs.placement].middle;
  return equity_year === null ? series : series.filter((ligne) => ligne.year <= equity_year);
});
</script>

<template>
  <div class="page-head">
    <div>
      <RouterLink to="/objectifs" class="retour">Tous les objectifs</RouterLink>
      <h1 class="page-title">{{ objectif?.label ?? "Ton objectif" }}</h1>
      <p>Pour acheter, tu dois réunir 20 % du prix, et le logement ne doit pas prendre plus d’un tiers de ton revenu brut.</p>
    </div>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />
  <div v-else-if="!objectif" class="skeleton bloc" aria-busy="true"></div>

  <div v-else class="bento">
    <ObjectifCard titre="Année d’achat" :placement="objectifs.placement" @update:placement="objectifs.choisirPlacement" :objectif="objectif" :projection="projection" class="span-8" />
    <EpargneCard :objectif="objectif" :cible="projection.equity_target" :delai="80" class="span-4" @enregistre="relancer" />
    <BaseCard label="Évolution de ton épargne" :delai="160" class="span-12">
      <ProjectionChart :projection="projection" :placement="objectifs.placement" />
    </BaseCard>
    <BaseCard :label="`Année par année, ${avec}`" :delai="240" class="span-12">
      <div class="defile" tabindex="0" role="region" aria-label="Tableau année par année">
        <table class="num">
          <thead>
            <tr><th scope="col">Année</th><th scope="col">Versé au total</th><th scope="col">Intérêts gagnés</th><th scope="col">Épargne totale</th></tr>
          </thead>
          <tbody>
            <tr v-for="ligne in annees" :key="ligne.year">
              <th scope="row">{{ ligne.year }}</th>
              <td>{{ formatMontantArrondi(ligne.contributions) }}</td>
              <td>{{ formatMontantArrondi(ligne.interest) }}</td>
              <td><b>{{ formatMontantArrondi(ligne.savings) }}</b></td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>

<style scoped>
.bloc {
  min-height: 420px;
}
.retour {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
}
.defile {
  overflow-x: auto;
  margin-top: var(--space-4);
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}
th,
td {
  padding: var(--space-3) var(--space-2);
  border-bottom: 1px solid var(--stroke);
  text-align: right;
  white-space: nowrap;
}
th:first-child {
  text-align: left;
}
thead th {
  font-size: 14px;
  font-weight: 500;
  color: var(--mute);
}
tbody th,
b {
  font-weight: 600;
}
tbody tr:last-child > * {
  border-bottom: 0;
}
</style>
