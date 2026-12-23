<!--
  Fichier     : frontend/src/components/objectifs/ObjectifForm.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Formulaire d'ajout / modification d'un objectif.
-->

<script setup>
import { computed, reactive, ref } from "vue";
import BaseInput from "../ui/BaseInput.vue";
import BaseButton from "../ui/BaseButton.vue";
import { PART_FONDS_PROPRES } from "../../utils/constants";
import { formatMontantArrondi, lireMontant } from "../../utils/format";
import { useObjectifsStore } from "../../stores/objectifs";

const props = defineProps({ objectif: { type: Object, default: null } }); // null = ajout
const emit = defineEmits(["enregistre", "annuler"]);
const store = useObjectifsStore();

const champs = reactive({
  label: props.objectif?.label ?? "",
  price: props.objectif ? String(props.objectif.price) : "",
  current_savings: props.objectif ? String(props.objectif.current_savings) : "0",
  monthly_savings: props.objectif ? String(props.objectif.monthly_savings) : "",
  // Le premier objectif créé devient le principal
  is_main: props.objectif?.is_main ?? store.liste.length === 0,
});
const erreurs = ref({});
const erreurApi = ref("");
const enCours = ref(false);

const aidePrix = computed(() => {
  const prix = lireMontant(champs.price);
  return prix > 0 ? `Fonds propres à réunir (20 %) : ${formatMontantArrondi(prix * PART_FONDS_PROPRES)}` : "";
});

async function envoyer() {
  const objectif = {
    label: champs.label.trim(),
    price: lireMontant(champs.price),
    current_savings: lireMontant(champs.current_savings) ?? 0,
    monthly_savings: lireMontant(champs.monthly_savings) ?? 0,
    is_main: champs.is_main,
  };

  // Mêmes règles que l'API, avec un message qui dit quoi faire
  const e = {};
  if (!objectif.label) e.label = "Donne un nom à l’objectif";
  if (!(objectif.price > 0)) e.price = "Indique un prix plus grand que 0";
  if (!(objectif.current_savings >= 0)) e.current_savings = "Indique un nombre, ou 0";
  if (!(objectif.monthly_savings >= 0)) e.monthly_savings = "Indique un nombre, ou 0";
  erreurs.value = e;
  erreurApi.value = "";
  if (Object.keys(e).length > 0) return;

  enCours.value = true;
  try {
    await store.enregistrer(props.objectif?.id, objectif);
    emit("enregistre");
  } catch (err) {
    erreurApi.value = err.message;
  } finally {
    enCours.value = false;
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="envoyer">
    <BaseInput v-model="champs.label" label="Nom du bien" maxlength="50" :error="erreurs.label" />
    <BaseInput v-model="champs.price" label="Prix du bien" montant :aide="aidePrix" :error="erreurs.price" />
    <BaseInput v-model="champs.current_savings" label="Déjà épargné" montant :error="erreurs.current_savings" />
    <BaseInput v-model="champs.monthly_savings" label="Objectif d’épargne par mois" montant :error="erreurs.monthly_savings" />
    <label class="case"><input v-model="champs.is_main" type="checkbox" /> Afficher cet objectif sur l’aperçu</label>
    <p v-if="erreurApi" class="alert" role="alert">{{ erreurApi }}</p>
    <div class="form-actions">
      <BaseButton type="submit" :disabled="enCours">{{ objectif ? "Enregistrer" : "Ajouter l’objectif" }}</BaseButton>
      <BaseButton variant="secondaire" @click="emit('annuler')">Annuler</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.case {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 44px;
}
.case input {
  width: 20px;
  height: 20px;
  accent-color: var(--text);
}
</style>
