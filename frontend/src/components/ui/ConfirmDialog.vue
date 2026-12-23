<!--
  Fichier     : frontend/src/components/ui/ConfirmDialog.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Confirmation avant une suppression, avec l'erreur éventuelle de l'API.
-->

<script setup>
import { ref } from "vue";
import BaseDialog from "./BaseDialog.vue";
import BaseButton from "./BaseButton.vue";

const props = defineProps({
  titre: { type: String, required: true },
  bouton: { type: String, default: "Supprimer" },
  action: { type: Function, required: true }, // fonction async qui fait la suppression
});
const emit = defineEmits(["fermer"]);

const enCours = ref(false);
const erreur = ref("");

async function confirmer() {
  enCours.value = true;
  erreur.value = "";
  try {
    await props.action();
    emit("fermer");
  } catch (e) {
    erreur.value = e.message;
  } finally {
    enCours.value = false;
  }
}
</script>

<template>
  <BaseDialog :titre="titre" @fermer="emit('fermer')">
    <p class="mute"><slot /></p>
    <p v-if="erreur" class="alert" role="alert">{{ erreur }}</p>
    <div class="form-actions actions">
      <BaseButton variant="danger" :disabled="enCours" @click="confirmer">{{ bouton }}</BaseButton>
      <BaseButton variant="secondaire" @click="emit('fermer')">Annuler</BaseButton>
    </div>
  </BaseDialog>
</template>

<style scoped>
.alert,
.actions {
  margin-top: var(--space-5);
}
</style>
