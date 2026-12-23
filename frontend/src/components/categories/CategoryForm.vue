<!--
  Fichier     : frontend/src/components/categories/CategoryForm.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Formulaire d'ajout / modification d'une catégorie.
-->

<script setup>
import { ref } from "vue";
import BaseInput from "../ui/BaseInput.vue";
import BaseSelect from "../ui/BaseSelect.vue";
import BaseButton from "../ui/BaseButton.vue";
import { TYPES_CATEGORIE } from "../../utils/constants";
import { useCategoriesStore } from "../../stores/categories";

const props = defineProps({ categorie: { type: Object, default: null } }); // null = ajout
const emit = defineEmits(["enregistre", "annuler"]);
const store = useCategoriesStore();

const nom = ref(props.categorie?.name ?? "");
const type = ref(props.categorie?.type ?? "need");
const erreurNom = ref("");
const erreurApi = ref("");
const enCours = ref(false);

async function envoyer() {
  erreurApi.value = "";
  erreurNom.value = nom.value.trim() ? "" : "Donne un nom à la catégorie";
  if (erreurNom.value) return;

  enCours.value = true;
  try {
    await store.enregistrer(props.categorie?.id, { name: nom.value.trim(), type: type.value });
    emit("enregistre");
  } catch (e) {
    erreurApi.value = e.message;
  } finally {
    enCours.value = false;
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="envoyer">
    <BaseInput v-model="nom" label="Nom" maxlength="100" :error="erreurNom" />
    <BaseSelect v-model="type" label="Type" :options="TYPES_CATEGORIE" />
    <p class="mute">Un besoin est indispensable (loyer, santé). Une envie est un choix (loisirs, abonnements).</p>
    <p v-if="erreurApi" class="alert" role="alert">{{ erreurApi }}</p>
    <div class="form-actions">
      <BaseButton type="submit" :disabled="enCours">{{ categorie ? "Enregistrer" : "Ajouter la catégorie" }}</BaseButton>
      <BaseButton variant="secondaire" @click="emit('annuler')">Annuler</BaseButton>
    </div>
  </form>
</template>
