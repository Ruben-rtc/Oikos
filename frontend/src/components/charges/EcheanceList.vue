<!--
  Fichier     : frontend/src/components/charges/EcheanceList.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Description : Factures à venir : pastille de date, badge ambre / rouge (docs/design.md 6.7).
-->

<script setup>
import BaseBadge from "../ui/BaseBadge.vue";
import MontantText from "../ui/MontantText.vue";
import { libelleFrequence } from "../../utils/constants";
import { formatJoursRestants, partiesDate } from "../../utils/format";

defineProps({ echeances: { type: Array, required: true } }); // charges avec next_due_date et days_left
</script>

<template>
  <ul>
    <li v-for="facture in echeances" :key="facture.id" :class="{ retard: facture.days_left < 0 }">
      <div class="date">
        <b>{{ partiesDate(facture.next_due_date).jour }}</b>
        <small>{{ partiesDate(facture.next_due_date).mois }}</small>
      </div>
      <div class="nom">
        <b>{{ facture.label }}</b>
        <BaseBadge v-if="facture.days_left < 0" couleur="rouge">En retard</BaseBadge>
        <BaseBadge v-else-if="facture.days_left <= 7" couleur="ambre">{{ formatJoursRestants(facture.next_due_date) }}</BaseBadge>
        <span v-else class="frequence">{{ libelleFrequence(facture.frequency_months) }}</span>
      </div>
      <MontantText :valeur="facture.amount" signe="depense" :devise="false" />
    </li>
  </ul>
</template>

<style scoped>
ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
}
li {
  display: grid;
  grid-template-columns: 52px 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 12px 14px 12px 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  background: var(--soft);
}
.retard {
  border-color: color-mix(in srgb, var(--red) 40%, transparent);
}
.date {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 52px;
  border: 1px solid var(--stroke);
  border-radius: var(--radius-md);
  background: var(--card);
}
.date b {
  font: 800 20px/1 var(--font-display);
  letter-spacing: -0.04em;
}
.date small {
  font: 600 10px/1.4 var(--font-num);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--mute);
}
.nom {
  min-width: 0;
}
.nom b {
  display: block;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.frequence {
  font-size: 14px;
  color: var(--mute);
}
</style>
