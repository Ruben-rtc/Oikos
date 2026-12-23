<!--
  Fichier     : frontend/src/components/ui/BaseSelect.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Liste déroulante avec libellé et message d'erreur (catégorie, fréquence, type).
-->

<script setup>
import { useId } from "vue";

defineProps({
  label: { type: String, required: true },
  options: { type: Array, required: true }, // [{ valeur, libelle }]
  invite: { type: String, default: "" }, // première ligne, non sélectionnable (« Choisis… »)
  error: { type: String, default: "" },
});
const valeur = defineModel({ type: [String, Number], default: "" });
const id = useId();
</script>

<template>
  <div class="champ">
    <label :for="id">{{ label }}</label>
    <select
      :id="id"
      v-model="valeur"
      :class="{ erreur: error }"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? id + '-info' : undefined"
    >
      <option v-if="invite" value="" disabled>{{ invite }}</option>
      <option v-for="option in options" :key="option.valeur" :value="option.valeur">{{ option.libelle }}</option>
    </select>
    <p v-if="error" :id="id + '-info'" class="info">{{ error }}</p>
  </div>
</template>

<style scoped>
.champ {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
label {
  font-size: 15px;
  font-weight: 600;
}
select {
  width: 100%;
  height: 48px;
  padding: 0 var(--space-3);
  border: 1px solid var(--line-2);
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--text);
  font-size: 16px;
}
select.erreur {
  border-color: var(--alerte-ink);
}
.info {
  font-size: 14px;
  color: var(--alerte-ink);
}
</style>
