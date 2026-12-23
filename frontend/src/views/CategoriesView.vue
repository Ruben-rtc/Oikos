<!--
  Fichier     : frontend/src/views/CategoriesView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Catégories : besoins et envies, ajout, modification et suppression.
-->

<script setup>
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseButton from "../components/ui/BaseButton.vue";
import BaseCard from "../components/ui/BaseCard.vue";
import BaseDialog from "../components/ui/BaseDialog.vue";
import ConfirmDialog from "../components/ui/ConfirmDialog.vue";
import EmptyState from "../components/ui/EmptyState.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import CategoryForm from "../components/categories/CategoryForm.vue";
import { useCategoriesStore } from "../stores/categories";
import * as categoryService from "../services/categoryService";
import { TYPES_CATEGORIE } from "../utils/constants";
import { useChargement } from "../utils/chargement";

const route = useRoute();
const router = useRouter();
const store = useCategoriesStore();
const { enCours, erreur, relancer } = useChargement(() => store.charger());

const PHRASES = {
  need: "Ce dont tu ne peux pas te passer. Idéal : 50 % du revenu net.",
  want: "Ce que tu choisis de t’offrir. Idéal : 30 % du revenu net.",
};

const formulaire = ref(false);
const aModifier = ref(null);
const aSupprimer = ref(null); // catégorie avec son expense_count

function ouvrir(categorie = null) {
  aModifier.value = categorie;
  formulaire.value = true;
}

function fermer() {
  formulaire.value = false;
  if (route.query.ajouter) router.replace("/categories");
}

// Lire le nombre de charges avant de demander la confirmation : elles seront supprimées aussi
async function demanderSuppression(categorie) {
  try {
    aSupprimer.value = await categoryService.getById(categorie.id);
  } catch (e) {
    erreur.value = e.message;
  }
}

watch(() => route.query.ajouter, (ajouter) => ajouter && ouvrir(), { immediate: true });
</script>

<template>
  <div class="page-head">
    <div>
      <h1 class="page-title">Tes <span class="serif">catégories.</span></h1>
      <p>Classe tes dépenses en besoins ou en envies. Ce qui reste de ton revenu, c’est ton épargne.</p>
    </div>
    <BaseButton variant="secondaire" @click="ouvrir()">Ajouter une catégorie</BaseButton>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />
  <div v-else-if="enCours && !store.charge" class="skeleton bloc" aria-busy="true"></div>

  <div v-else class="bento">
    <BaseCard v-for="(type, i) in TYPES_CATEGORIE" :key="type.valeur" :label="type.libelle + 's'" :couleur="type.couleur" :delai="i * 80" class="span-6">
      <p class="mute phrase">{{ PHRASES[type.valeur] }}</p>
      <ul v-if="store.liste.some((c) => c.type === type.valeur)">
        <li v-for="categorie in store.liste.filter((c) => c.type === type.valeur)" :key="categorie.id">
          <b>{{ categorie.name }}</b>
          <span>
            <BaseButton variant="discret" :aria-label="'Modifier ' + categorie.name" @click="ouvrir(categorie)">Modifier</BaseButton>
            <BaseButton variant="discret-danger" :aria-label="'Supprimer ' + categorie.name" @click="demanderSuppression(categorie)">Supprimer</BaseButton>
          </span>
        </li>
      </ul>
      <EmptyState v-else message="Aucune catégorie de ce type pour l’instant." />
    </BaseCard>
  </div>

  <BaseDialog v-if="formulaire" :titre="aModifier ? 'Modifier la catégorie' : 'Ajouter une catégorie'" @fermer="fermer">
    <CategoryForm :categorie="aModifier" @enregistre="fermer" @annuler="fermer" />
  </BaseDialog>

  <ConfirmDialog
    v-if="aSupprimer"
    titre="Supprimer la catégorie ?"
    :action="() => store.supprimer(aSupprimer.id)"
    @fermer="aSupprimer = null"
  >
    <template v-if="aSupprimer.expense_count > 0">
      « {{ aSupprimer.name }} » contient {{ aSupprimer.expense_count }} charge{{ aSupprimer.expense_count > 1 ? "s" : "" }}, qui
      {{ aSupprimer.expense_count > 1 ? "seront supprimées" : "sera supprimée" }} aussi.
    </template>
    <template v-else>« {{ aSupprimer.name }} » ne contient aucune charge.</template>
  </ConfirmDialog>
</template>

<style scoped>
.bloc {
  min-height: 320px;
}
.phrase {
  margin-top: var(--space-4);
}
ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-5);
  border-radius: var(--radius-lg);
  background: var(--soft);
}
li b {
  font-weight: 600;
  overflow-wrap: anywhere;
}
</style>
