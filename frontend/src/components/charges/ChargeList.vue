<!--
  Fichier     : frontend/src/components/charges/ChargeList.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Liste des charges avec leur montant et leur coût mensuel.
-->

<script setup>
import CategoryDot from "../categories/CategoryDot.vue";
import MontantText from "../ui/MontantText.vue";
import BaseButton from "../ui/BaseButton.vue";
import { libelleFrequence } from "../../utils/constants";
import { formatMontant } from "../../utils/format";

// charges : celles de l'API, avec leur monthly_cost
defineProps({ charges: { type: Array, required: true } });
const emit = defineEmits(["modifier", "supprimer"]);
</script>

<template>
  <ul>
    <li v-for="charge in charges" :key="charge.id">
      <div class="nom">
        <b>{{ charge.label }}</b>
        <span><CategoryDot :nom="charge.category_name" :type="charge.category_type" /> · {{ libelleFrequence(charge.frequency_months) }}</span>
      </div>
      <div class="cout">
        <span><MontantText :valeur="charge.monthly_cost" signe="depense" /> <small>/ mois</small></span>
        <!-- La facture réelle, seulement si elle diffère du coût mensuel -->
        <small v-if="charge.frequency_months > 1" class="num">facture de {{ formatMontant(charge.amount) }}</small>
      </div>
      <div class="actions">
        <BaseButton variant="discret" :aria-label="'Modifier ' + charge.label" @click="emit('modifier', charge)">Modifier</BaseButton>
        <BaseButton variant="discret-danger" :aria-label="'Supprimer ' + charge.label" @click="emit('supprimer', charge)">Supprimer</BaseButton>
      </div>
    </li>
  </ul>
</template>

<style scoped>
ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: var(--space-2) var(--space-6);
  padding: var(--space-3) var(--space-2) var(--space-3) var(--space-5);
  border-radius: var(--radius-lg);
  background: var(--soft);
}
.nom {
  min-width: 0;
}
.nom b {
  display: block;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.nom > span,
small {
  font-size: 14px;
  color: var(--mute);
}
.cout {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-weight: 500;
}
.cout small {
  font-weight: 400;
}
@media (max-width: 719px) {
  li {
    grid-template-columns: 1fr auto;
    padding: var(--space-4) var(--space-4) var(--space-1);
  }
  .actions {
    grid-column: 1 / -1;
    margin-left: -14px;
  }
}
</style>
