<!--
  Fichier     : frontend/src/components/objectifs/EpargneForm.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Régler l'objectif d'épargne : combien mettre de côté par mois, et combien est déjà épargné.
-->

<script setup>
import { computed, reactive, ref } from "vue";
import BaseInput from "../ui/BaseInput.vue";
import BaseButton from "../ui/BaseButton.vue";
import { formatMontantArrondi, lireMontant } from "../../utils/format";
import { useObjectifsStore } from "../../stores/objectifs";

const props = defineProps({ objectif: { type: Object, required: true } });
const emit = defineEmits(["enregistre", "annuler"]);
const store = useObjectifsStore();

const champs = reactive({
  monthly_savings: String(props.objectif.monthly_savings),
  current_savings: String(props.objectif.current_savings),
});
const erreurs = ref({});
const erreurApi = ref("");
const enCours = ref(false);

// La capacité d'épargne vient de l'API (null si le revenu net n'est pas renseigné)
const aide = computed(() =>
  store.capacite > 0 ? `Ton budget permet jusqu’à ${formatMontantArrondi(store.capacite)} par mois, pour tous tes objectifs.` : "",
);

async function envoyer() {
  const monthly_savings = lireMontant(champs.monthly_savings) ?? 0;
  const current_savings = lireMontant(champs.current_savings) ?? 0;

  const e = {};
  if (!(monthly_savings >= 0)) e.monthly_savings = "Indique un nombre, ou 0";
  if (!(current_savings >= 0)) e.current_savings = "Indique un nombre, ou 0";
  erreurs.value = e;
  erreurApi.value = "";
  if (Object.keys(e).length > 0) return;

  enCours.value = true;
  try {
    // L'API attend l'objectif complet : le nom, le prix et « principal » ne changent pas
    const { id, label, price, is_main } = props.objectif;
    await store.enregistrer(id, { label, price: Number(price), is_main: Boolean(is_main), monthly_savings, current_savings });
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
    <BaseInput v-model="champs.monthly_savings" label="Je veux épargner par mois" montant :aide="aide" :error="erreurs.monthly_savings" />
    <BaseInput v-model="champs.current_savings" label="J’ai déjà épargné" montant :error="erreurs.current_savings" />
    <p v-if="erreurApi" class="alert" role="alert">{{ erreurApi }}</p>
    <div class="form-actions">
      <BaseButton type="submit" :disabled="enCours">Enregistrer</BaseButton>
      <BaseButton variant="secondaire" @click="emit('annuler')">Annuler</BaseButton>
    </div>
  </form>
</template>
