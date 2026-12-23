<!--
  Fichier     : frontend/src/views/DashboardView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Aperçu : année d'achat, fonds propres, coût mensuel, 50/30/20, factures et projection.
-->

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import BaseCard from "../components/ui/BaseCard.vue";
import EmptyState from "../components/ui/EmptyState.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import ObjectifCard from "../components/objectifs/ObjectifCard.vue";
import ObjectifRing from "../components/objectifs/ObjectifRing.vue";
import MensuelBars from "../components/charts/MensuelBars.vue";
import RepartitionBar from "../components/charts/RepartitionBar.vue";
import ProjectionChart from "../components/charts/ProjectionChart.vue";
import EcheanceList from "../components/charges/EcheanceList.vue";
import { useAuthStore } from "../stores/auth";
import { useChargesStore } from "../stores/charges";
import { useObjectifsStore } from "../stores/objectifs";
import { useChargement } from "../utils/chargement";
import { sortiesParMois } from "../utils/dates";
import { formatDateLongue, formatMontant } from "../utils/format";

const router = useRouter();
const auth = useAuthStore();
const charges = useChargesStore();
const objectifs = useObjectifsStore();

const { enCours, erreur, relancer } = useChargement(() =>
  Promise.all([auth.chargerProfil(), charges.charger(), charges.chargerApercu(), objectifs.charger()]),
);

// Les premières factures suffisent sur l'aperçu : la tuile reste à la hauteur de sa voisine
const NB_FACTURES = 5;

// Le scénario choisi change l'année ET la courbe
const scenario = ref("realiste");
const objectif = computed(() => objectifs.principal);
const projection = computed(() => objectifs.projections[objectif.value?.id]);
const mois = computed(() => sortiesParMois(charges.liste));
</script>

<template>
  <div class="page-head">
    <h1 class="display">
      {{ auth.user ? `Salut ${auth.user.firstname},` : "Salut," }}<br />
      <template v-if="objectif">ta maison <span class="serif grad">approche.</span></template>
      <template v-else>on <span class="serif grad">commence ?</span></template>
    </h1>
    <span class="chip">{{ formatDateLongue() }}</span>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />

  <!-- Chargement : blocs à la forme des tuiles -->
  <div v-else-if="enCours" class="bento" aria-busy="true" aria-label="Chargement">
    <div class="skeleton span-8 grand"></div>
    <div class="skeleton span-4 grand"></div>
    <div class="skeleton span-7 moyen"></div>
    <div class="skeleton span-5 moyen"></div>
  </div>

  <div v-else class="bento">
    <template v-if="objectif">
      <ObjectifCard v-model:scenario="scenario" :objectif="objectif" :projection="projection" class="span-8" />
      <BaseCard label="Fonds propres" couleur="var(--blue)" :delai="100" class="span-4">
        <ObjectifRing :epargne="objectif.current_savings" :cible="projection.equity_target" />
      </BaseCard>
    </template>
    <BaseCard v-else label="Ton objectif" couleur="var(--orange)" class="span-12">
      <EmptyState
        message="Aucun objectif pour l’instant. Ajoute le prix du bien que tu vises pour savoir quand tu auras réuni les fonds propres."
        action-label="Ajouter un objectif"
        @action="router.push('/objectifs?ajouter=1')"
      />
    </BaseCard>

    <BaseCard label="Le vrai coût d’un mois" :delai="150" class="span-7">
      <template v-if="charges.liste.length > 0">
        <div class="total">
          <p class="amount-xl">{{ formatMontant(charges.mensuel.total, { devise: false }) }}<small>CHF / mois</small></p>
          <p class="mute">Les factures tombent en pics. Oikos les lisse en une seule mensualité.</p>
        </div>
        <MensuelBars :mois="mois" :moyenne="charges.mensuel.total" />
      </template>
      <EmptyState
        v-else
        message="Aucune charge pour l’instant. Ajoute ton loyer pour commencer."
        action-label="Ajouter une charge"
        @action="router.push('/charges?ajouter=1')"
      />
    </BaseCard>

    <BaseCard label="Règle 50 · 30 · 20" :delai="200" :class="objectif ? 'span-5' : 'span-5 large-tablette'">
      <RepartitionBar v-if="charges.repartition" :repartition="charges.repartition" />
      <EmptyState
        v-else
        message="Renseigne ton revenu net pour comparer ton budget à la règle 50/30/20."
        action-label="Compléter mon profil"
        @action="router.push('/profil')"
      />
    </BaseCard>

    <BaseCard label="30 prochains jours" couleur="var(--amber)" :delai="250" :class="objectif ? 'span-5 large-tablette' : 'span-12'">
      <template v-if="charges.echeances.charges.length > 0">
        <EcheanceList :echeances="charges.echeances.charges.slice(0, NB_FACTURES)" />
        <p v-if="charges.echeances.charges.length > NB_FACTURES" class="somme mute">
          et {{ charges.echeances.charges.length - NB_FACTURES }} de plus, comprises dans le total
        </p>
        <p class="somme"><span class="mute">À payer</span><b class="num">{{ formatMontant(charges.echeances.total, { signe: "depense" }) }}</b></p>
      </template>
      <EmptyState v-else message="Aucune facture dans les 30 prochains jours." />
    </BaseCard>

    <BaseCard v-if="objectif" label="Projection" couleur="var(--blue)" :delai="300" class="span-7">
      <h2 class="h3 titre">Trois chemins, <span class="serif">une maison.</span></h2>
      <ProjectionChart :projection="projection" :scenario="scenario" />
      <RouterLink :to="`/objectifs/${objectif.id}`" class="lien">Voir le détail année par année</RouterLink>
    </BaseCard>
  </div>
</template>

<style scoped>
.grand {
  min-height: 420px;
}
.moyen {
  min-height: 280px;
}
.total {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-6);
  margin-top: var(--space-4);
}
.total small {
  margin-left: 6px;
  font: 500 18px/1 var(--font-sans);
  letter-spacing: 0;
  color: var(--mute);
}
.total .mute {
  max-width: 20em;
  font-size: 15px;
}
.titre {
  margin-top: var(--space-3);
}
.titre .serif {
  font-size: 1.15em;
  color: var(--orange-ink); /* la maison */
}
.somme {
  display: flex;
  justify-content: space-between;
  margin-top: var(--space-4);
  padding: 0 14px;
}
.lien {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
}
</style>
