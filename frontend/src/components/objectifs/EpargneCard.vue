<!--
  Fichier     : frontend/src/components/objectifs/EpargneCard.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Tuile « Ton épargne » : fonds propres réunis et objectif d'épargne par mois, modifiable sur place (docs/design.md 6.6).
-->

<script setup>
import { ref } from "vue";
import BaseButton from "../ui/BaseButton.vue";
import BaseCard from "../ui/BaseCard.vue";
import BaseDialog from "../ui/BaseDialog.vue";
import EpargneForm from "./EpargneForm.vue";
import ObjectifRing from "./ObjectifRing.vue";
import { formatMontantArrondi } from "../../utils/format";

defineProps({
  objectif: { type: Object, required: true },
  cible: { type: Number, required: true }, // 20 % du prix
});
const emit = defineEmits(["enregistre"]);

const formulaire = ref(false);

function terminer() {
  formulaire.value = false;
  emit("enregistre");
}
</script>

<template>
  <BaseCard label="Ton épargne" class="epargne">
    <ObjectifRing :epargne="objectif.current_savings" :cible="cible" />
    <div class="mensuel">
      <p>
        <span>Objectif par mois</span>
        <b class="num">{{ formatMontantArrondi(objectif.monthly_savings) }}</b>
      </p>
      <BaseButton variant="secondaire" aria-label="Modifier mon objectif d’épargne" @click="formulaire = true">Modifier</BaseButton>
    </div>

    <BaseDialog v-if="formulaire" titre="Ton objectif d’épargne" @fermer="formulaire = false">
      <EpargneForm :objectif="objectif" @enregistre="terminer" @annuler="formulaire = false" />
    </BaseDialog>
  </BaseCard>
</template>

<style scoped>
.epargne {
  display: flex;
  flex-direction: column;
}
.mensuel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--stroke);
}
.mensuel p {
  display: flex;
  flex-direction: column;
}
.mensuel span {
  font-size: 13px;
  color: var(--mute);
}
.mensuel b {
  font-size: 18px;
  font-weight: 600;
  color: var(--epargne-ink);
}
</style>
