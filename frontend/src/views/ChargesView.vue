<!--
  Fichier     : frontend/src/views/ChargesView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Charges : liste avec coût mensuel, ajout, modification et suppression.
-->

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseCard from "../components/ui/BaseCard.vue";
import BaseDialog from "../components/ui/BaseDialog.vue";
import ConfirmDialog from "../components/ui/ConfirmDialog.vue";
import EmptyState from "../components/ui/EmptyState.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import ChargeForm from "../components/charges/ChargeForm.vue";
import ChargeList from "../components/charges/ChargeList.vue";
import { useChargesStore } from "../stores/charges";
import { useCategoriesStore } from "../stores/categories";
import { useChargement } from "../utils/chargement";
import { formatMontant } from "../utils/format";

const route = useRoute();
const router = useRouter();
const store = useChargesStore();
const categories = useCategoriesStore();
const { enCours, erreur, relancer } = useChargement(() => Promise.all([store.charger(), categories.charger()]));

const formulaire = ref(false); // fenêtre ouverte ?
const aModifier = ref(null); // charge à modifier, ou null pour un ajout
const aSupprimer = ref(null);

// La liste complète (avec date et catégorie), à laquelle on ajoute le coût mensuel, de la plus chère à la moins chère
const lignes = computed(() => {
  const couts = new Map(store.mensuel?.charges.map((c) => [c.id, c.monthly_cost]));
  return store.liste.map((c) => ({ ...c, monthly_cost: couts.get(c.id) ?? 0 })).sort((a, b) => b.monthly_cost - a.monthly_cost);
});

function ouvrir(charge = null) {
  aModifier.value = charge;
  formulaire.value = true;
}

function fermer() {
  formulaire.value = false;
  // Retirer « ?ajouter=1 » de l'adresse, pour que le bouton de l'en-tête marche à nouveau
  if (route.query.ajouter) router.replace("/charges");
}

// Le bouton « Ajouter une charge » de l'en-tête mène à /charges?ajouter=1
watch([() => route.query.ajouter, enCours], ([ajouter, attente]) => {
  if (ajouter && !attente && !erreur.value) ouvrir();
}, { immediate: true });
</script>

<template>
  <div class="page-head">
    <div>
      <h1 class="page-title">Tes charges <span class="serif">par mois.</span></h1>
      <p>Une facture annuelle est divisée par 12 : tu vois ce que chaque charge te coûte vraiment.</p>
    </div>
    <span v-if="store.mensuel" class="chip num">{{ formatMontant(store.mensuel.total) }} / mois</span>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />
  <div v-else-if="enCours && !store.charge" class="skeleton bloc" aria-busy="true"></div>

  <BaseCard v-else label="Toutes les charges">
    <ChargeList v-if="lignes.length > 0" :charges="lignes" @modifier="ouvrir" @supprimer="aSupprimer = $event" />
    <EmptyState v-else message="Aucune charge pour l’instant. Ajoute ton loyer pour commencer." action-label="Ajouter une charge" @action="ouvrir()" />
  </BaseCard>

  <BaseDialog v-if="formulaire" :titre="aModifier ? 'Modifier la charge' : 'Ajouter une charge'" @fermer="fermer">
    <!-- Une charge a toujours une catégorie : il en faut au moins une -->
    <EmptyState
      v-if="categories.liste.length === 0"
      message="Il te faut d’abord une catégorie, par exemple « Logement »."
      action-label="Créer une catégorie"
      @action="router.push('/categories?ajouter=1')"
    />
    <ChargeForm v-else :charge="aModifier" @enregistre="fermer" @annuler="fermer" />
  </BaseDialog>

  <ConfirmDialog
    v-if="aSupprimer"
    titre="Supprimer la charge ?"
    :action="() => store.supprimer(aSupprimer.id)"
    @fermer="aSupprimer = null"
  >
    « {{ aSupprimer.label }} » sera supprimée définitivement.
  </ConfirmDialog>
</template>

<style scoped>
.bloc {
  min-height: 400px;
}
</style>
