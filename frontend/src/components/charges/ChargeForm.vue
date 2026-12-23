<!--
  Fichier     : frontend/src/components/charges/ChargeForm.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Formulaire d'ajout / modification d'une charge.
-->

<script setup>
import { computed, reactive, ref } from "vue";
import BaseInput from "../ui/BaseInput.vue";
import BaseSelect from "../ui/BaseSelect.vue";
import BaseButton from "../ui/BaseButton.vue";
import { FREQUENCES } from "../../utils/constants";
import { formatMontant, lireMontant } from "../../utils/format";
import { aujourdhui } from "../../utils/dates";
import { useChargesStore } from "../../stores/charges";
import { useCategoriesStore } from "../../stores/categories";

const props = defineProps({ charge: { type: Object, default: null } }); // null = ajout
const emit = defineEmits(["enregistre", "annuler"]);
const store = useChargesStore();
const categories = useCategoriesStore();

const champs = reactive({
  label: props.charge?.label ?? "",
  amount: props.charge ? String(props.charge.amount) : "",
  frequency_months: props.charge?.frequency_months ?? 1,
  reference_date: props.charge?.reference_date.slice(0, 10) ?? aujourdhui(),
  category_id: props.charge?.category_id ?? "",
});
const erreurs = ref({});
const erreurApi = ref("");
const enCours = ref(false);

const optionsCategories = computed(() => categories.liste.map((c) => ({ valeur: c.id, libelle: c.name })));

// Aperçu du coût lissé, pour les factures qui ne tombent pas tous les mois
const coutMensuel = computed(() => {
  const montant = lireMontant(champs.amount);
  return montant > 0 && champs.frequency_months > 1 ? montant / champs.frequency_months : null;
});

// Mêmes règles que l'API, avec un message qui dit quoi faire
function verifier(montant) {
  const e = {};
  if (!champs.label.trim()) e.label = "Donne un nom à la charge";
  if (!(montant > 0)) e.amount = "Indique un montant plus grand que 0, par exemple 1250.50";
  if (!champs.reference_date) e.reference_date = "Indique une date qui existe";
  if (!champs.category_id) e.category_id = "Choisis une catégorie";
  return e;
}

async function envoyer() {
  const montant = lireMontant(champs.amount);
  erreurApi.value = "";
  erreurs.value = verifier(montant);
  if (Object.keys(erreurs.value).length > 0) return;

  enCours.value = true;
  try {
    await store.enregistrer(props.charge?.id, { ...champs, label: champs.label.trim(), amount: montant });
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
    <BaseInput v-model="champs.label" label="Nom de la charge" maxlength="50" :error="erreurs.label" />
    <BaseInput
      v-model="champs.amount"
      label="Montant de la facture"
      montant
      :error="erreurs.amount"
      :aide="coutMensuel ? `Soit ${formatMontant(coutMensuel)} par mois` : ''"
    />
    <BaseSelect v-model="champs.frequency_months" label="Fréquence" :options="FREQUENCES" />
    <BaseInput
      v-model="champs.reference_date"
      label="Date d’une échéance"
      type="date"
      aide="Passée ou future : Oikos calcule les suivantes."
      :error="erreurs.reference_date"
    />
    <BaseSelect v-model="champs.category_id" label="Catégorie" invite="Choisis une catégorie" :options="optionsCategories" :error="erreurs.category_id" />
    <p v-if="erreurApi" class="alert" role="alert">{{ erreurApi }}</p>
    <div class="form-actions">
      <BaseButton type="submit" :disabled="enCours">{{ charge ? "Enregistrer" : "Ajouter la charge" }}</BaseButton>
      <BaseButton variant="secondaire" @click="emit('annuler')">Annuler</BaseButton>
    </div>
  </form>
</template>
