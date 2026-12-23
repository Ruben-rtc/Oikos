<!--
  Fichier     : frontend/src/views/ObjectifsView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Objectifs d'achat : une tuile par objectif, ajout, modification et suppression.
-->

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseBadge from "../components/ui/BaseBadge.vue";
import BaseButton from "../components/ui/BaseButton.vue";
import BaseCard from "../components/ui/BaseCard.vue";
import BaseDialog from "../components/ui/BaseDialog.vue";
import ConfirmDialog from "../components/ui/ConfirmDialog.vue";
import EmptyState from "../components/ui/EmptyState.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import ProgressBar from "../components/ui/ProgressBar.vue";
import ObjectifForm from "../components/objectifs/ObjectifForm.vue";
import { useObjectifsStore } from "../stores/objectifs";
import { PLACEMENTS } from "../utils/constants";
import { useChargement } from "../utils/chargement";
import { formatMontantArrondi } from "../utils/format";

const route = useRoute();
const router = useRouter();
const store = useObjectifsStore();
const { enCours, erreur, relancer } = useChargement(() => store.charger());

// Chaque objectif avec son année (placement choisi) et la part des fonds propres déjà réunie
const objectifs = computed(() =>
  store.liste.map((o) => {
    const { equity_target, investments } = store.projections[o.id];
    const { purchase_year, equity_year } = investments[store.placement].middle;
    return {
      ...o,
      annee: purchase_year ?? equity_year,
      detail: purchase_year ? "Achat possible" : "Fonds propres réunis",
      reunis: Math.min(100, (o.current_savings / equity_target) * 100),
    };
  }),
);

// Le placement choisi sur l'aperçu, écrit en toutes lettres
const avec = computed(() => PLACEMENTS.find((p) => p.valeur === store.placement).avec);

const formulaire = ref(false);
const aModifier = ref(null);
const aSupprimer = ref(null);

function ouvrir(objectif = null) {
  aModifier.value = objectif;
  formulaire.value = true;
}

function fermer() {
  formulaire.value = false;
  if (route.query.ajouter) router.replace("/objectifs");
}

watch([() => route.query.ajouter, enCours], ([ajouter, attente]) => {
  if (ajouter && !attente && !erreur.value) ouvrir();
}, { immediate: true });
</script>

<template>
  <div class="page-head">
    <div>
      <h1 class="page-title">Tes objectifs <span class="serif">d’achat.</span></h1>
      <p v-if="store.capacite !== null">
        Tu prévois d’épargner {{ formatMontantArrondi(store.totalMensuel) }} par mois. Ton budget permet jusqu’à {{ formatMontantArrondi(store.capacite) }}.
      </p>
    </div>
    <BaseButton variant="secondaire" @click="ouvrir()">Ajouter un objectif</BaseButton>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />
  <div v-else-if="enCours && !store.charge" class="skeleton bloc" aria-busy="true"></div>

  <template v-else>
    <p v-if="store.alerte" class="alert attention" role="status">{{ store.alerte }}</p>

    <div v-if="objectifs.length > 0" class="bento">
      <BaseCard v-for="(objectif, i) in objectifs" :key="objectif.id" :label="objectif.label" :delai="i * 80" class="span-6">
        <div class="ligne">
          <p>
            <span class="annee">{{ objectif.annee ?? "30 ans et +" }}</span>
            <span class="mute">{{ objectif.annee ? objectif.detail : "Pas encore à portée" }}, {{ avec }}</span>
          </p>
          <BaseBadge v-if="objectif.is_main">Principal</BaseBadge>
        </div>
        <ProgressBar libelle="Fonds propres réunis" :valeur="objectif.reunis" couleur="var(--epargne)" />
        <dl class="num">
          <div><dt>Prix</dt><dd>{{ formatMontantArrondi(objectif.price) }}</dd></div>
          <div><dt>Déjà épargné</dt><dd>{{ formatMontantArrondi(objectif.current_savings) }}</dd></div>
          <div><dt>Épargne par mois</dt><dd>{{ formatMontantArrondi(objectif.monthly_savings) }}</dd></div>
        </dl>
        <div class="actions">
          <BaseButton variant="secondaire" @click="router.push(`/objectifs/${objectif.id}`)">Voir le détail</BaseButton>
          <BaseButton variant="discret" :aria-label="'Modifier ' + objectif.label" @click="ouvrir(objectif)">Modifier</BaseButton>
          <BaseButton variant="discret-danger" :aria-label="'Supprimer ' + objectif.label" @click="aSupprimer = objectif">Supprimer</BaseButton>
        </div>
      </BaseCard>
    </div>
    <BaseCard v-else label="Tes objectifs">
      <EmptyState message="Aucun objectif pour l’instant. Ajoute le bien que tu veux acheter : Oikos calcule en quelle année ce sera possible." />
    </BaseCard>
  </template>

  <BaseDialog v-if="formulaire" :titre="aModifier ? 'Modifier l’objectif' : 'Ajouter un objectif'" @fermer="fermer">
    <ObjectifForm :objectif="aModifier" @enregistre="fermer" @annuler="fermer" />
  </BaseDialog>

  <ConfirmDialog v-if="aSupprimer" titre="Supprimer l’objectif ?" :action="() => store.supprimer(aSupprimer.id)" @fermer="aSupprimer = null">
    « {{ aSupprimer.label }} » sera supprimé définitivement.
  </ConfirmDialog>
</template>

<style scoped>
.bloc {
  min-height: 320px;
}
.alert {
  margin-bottom: var(--space-4);
}
.ligne {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin: var(--space-3) 0 var(--space-5);
}
.annee {
  display: block;
  font: 700 44px/1.1 var(--font-title);
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
dl {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin: var(--space-5) 0;
}
dt {
  font-size: 14px;
  color: var(--mute);
}
dd {
  margin: 0;
  font-weight: 600;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}
</style>
