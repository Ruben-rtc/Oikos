<!--
  Fichier     : frontend/src/components/charges/EcheanceList.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Factures à venir en petites tuiles : date, montant, catégorie, badge si c'est bientôt (docs/design.md 6.7).
-->

<script setup>
import CategoryDot from "../categories/CategoryDot.vue";
import BaseBadge from "../ui/BaseBadge.vue";
import MontantText from "../ui/MontantText.vue";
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
      <div class="infos">
        <p class="nom" :title="facture.label">{{ facture.label }}</p>
        <MontantText :valeur="facture.amount" signe="depense" :devise="false" />
        <CategoryDot :nom="facture.category_name" :type="facture.category_type" class="categorie" />
        <BaseBadge v-if="facture.days_left < 0" couleur="rouge">En retard</BaseBadge>
        <BaseBadge v-else-if="facture.days_left <= 7">{{ formatJoursRestants(facture.next_due_date) }}</BaseBadge>
      </div>
    </li>
  </ul>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: var(--space-2);
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  gap: var(--space-3);
  min-width: 0;
  padding: var(--space-3);
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  background: var(--soft);
}
.retard {
  border-color: var(--alerte);
}
.date {
  flex: none;
  width: 28px;
  text-align: center;
}
.date b {
  display: block;
  font: 700 22px/1.1 var(--font-title);
  letter-spacing: -0.02em;
}
.date small,
.categorie {
  font-size: 13px;
  color: var(--mute);
}
.infos {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  min-width: 0;
  font-size: 15px;
}
.nom {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 500;
}
</style>
