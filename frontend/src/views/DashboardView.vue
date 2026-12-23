<!--
  Fichier     : frontend/src/views/DashboardView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Aperçu : année d'achat, fonds propres, coût mensuel, 50/30/20, factures et projection.
-->

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import CategoryDot from "../components/categories/CategoryDot.vue";
import BaseCard from "../components/ui/BaseCard.vue";
import EmptyState from "../components/ui/EmptyState.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import ObjectifCard from "../components/objectifs/ObjectifCard.vue";
import EpargneCard from "../components/objectifs/EpargneCard.vue";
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

// Les premières factures suffisent sur l'aperçu : elles tiennent sur une ligne
const NB_FACTURES = 6;

// Le placement choisi (dans le store) change l'année ET la courbe
const objectif = computed(() => objectifs.principal);
const projection = computed(() => objectifs.projections[objectif.value?.id]);
const mois = computed(() => sortiesParMois(charges.liste));
</script>

<template>
  <div class="page-head">
    <h1 class="display">
      {{ auth.user ? `Salut ${auth.user.firstname},` : "Salut," }}
      voici <span class="serif">ton budget.</span>
    </h1>
    <span class="chip">{{ formatDateLongue() }}</span>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />

  <!-- Chargement : blocs à la forme des tuiles -->
  <div v-else-if="enCours" class="bento" aria-busy="true" aria-label="Chargement">
    <div class="skeleton span-5 large-tablette grand"></div>
    <div class="skeleton span-3 grand"></div>
    <div class="skeleton span-4 grand"></div>
    <div class="skeleton span-5 large-tablette moyen"></div>
    <div class="skeleton span-7 moyen"></div>
  </div>

  <div v-else class="bento">
    <template v-if="objectif">
      <ObjectifCard :placement="objectifs.placement" @update:placement="objectifs.choisirPlacement" :objectif="objectif" :projection="projection" class="span-5 large-tablette" />
      <EpargneCard :objectif="objectif" :cible="projection.equity_target" :delai="50" class="span-3" />
    </template>
    <BaseCard v-else label="Ton objectif" class="span-12">
      <EmptyState
        message="Aucun objectif pour l’instant. Ajoute le bien que tu veux acheter : Oikos calcule en quelle année ce sera possible."
        action-label="Ajouter un objectif"
        @action="router.push('/objectifs?ajouter=1')"
      />
    </BaseCard>

    <BaseCard label="Où va ton revenu" :delai="100" :class="objectif ? 'span-4' : 'span-7'">
      <RepartitionBar v-if="charges.repartition" :repartition="charges.repartition" />
      <EmptyState
        v-else
        message="Renseigne ton revenu net pour comparer ton budget à la règle 50/30/20."
        action-label="Compléter mon profil"
        @action="router.push('/profil')"
      />
    </BaseCard>

    <BaseCard label="Tes charges par mois" :delai="150" class="span-5 large-tablette cout">
      <template v-if="charges.liste.length > 0">
        <div class="total">
          <p class="amount-xl">{{ formatMontant(charges.mensuel.total, { devise: false }) }}<small>CHF / mois</small></p>
          <ul class="legende">
            <li><CategoryDot nom="Besoins" type="need" /> <b class="num">{{ formatMontant(charges.mensuel.total_need, { devise: false }) }}</b></li>
            <li><CategoryDot nom="Envies" type="want" /> <b class="num">{{ formatMontant(charges.mensuel.total_want, { devise: false }) }}</b></li>
          </ul>
        </div>
        <p class="mute legende-graphique">Tes factures des 12 prochains mois</p>
        <MensuelBars :mois="mois" :moyenne="charges.mensuel.total" />
      </template>
      <EmptyState
        v-else
        message="Aucune charge pour l’instant. Ajoute ton loyer pour commencer."
        action-label="Ajouter une charge"
        @action="router.push('/charges?ajouter=1')"
      />
    </BaseCard>

    <BaseCard v-if="objectif" label="Évolution de ton épargne" :delai="200" class="span-7">
      <ProjectionChart :projection="projection" :placement="objectifs.placement" />
      <RouterLink :to="`/objectifs/${objectif.id}`" class="lien">Voir le détail année par année</RouterLink>
    </BaseCard>

    <BaseCard label="À payer ces 30 prochains jours" :delai="250" class="span-12">
      <template v-if="charges.echeances.charges.length > 0">
        <p class="somme mute">
          {{ charges.echeances.charges.length }} {{ charges.echeances.charges.length > 1 ? "factures" : "facture" }}
          <b class="num">{{ formatMontant(charges.echeances.total, { signe: "depense" }) }}</b>
        </p>
        <EcheanceList :echeances="charges.echeances.charges.slice(0, NB_FACTURES)" />
        <RouterLink v-if="charges.echeances.charges.length > NB_FACTURES" to="/charges" class="lien">Voir toutes les charges</RouterLink>
      </template>
      <EmptyState v-else message="Aucune facture dans les 30 prochains jours." />
    </BaseCard>
  </div>
</template>

<style scoped>
.grand {
  min-height: 300px;
}
.moyen {
  min-height: 280px;
}
/* Le graphique prend la hauteur qui reste dans la tuile */
.cout {
  display: flex;
  flex-direction: column;
}
.total {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-6);
  margin-top: var(--space-3);
}
.total small {
  margin-left: 6px;
  font: 500 14px/1 var(--font-sans);
  letter-spacing: 0;
  color: var(--mute);
}
.legende {
  display: flex;
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 14px;
  color: var(--mute);
}
.legende-graphique {
  margin-top: var(--space-5);
  font-size: 13px;
}
.legende b {
  margin-left: 4px;
  font-weight: 600;
  color: var(--text);
}
.somme {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  margin-top: var(--space-2);
  font-size: 14px;
}
.somme b {
  order: -1; /* le total d'abord */
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
}
.lien {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-bottom: calc(-1 * var(--space-3));
  font-size: 14px;
  font-weight: 600;
}
</style>
