<!--
  Fichier     : frontend/src/components/ui/BaseInput.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Champ de saisie avec libellé, aide et message d'erreur (docs/design.md 6.3).
-->

<script setup>
import { useId } from "vue";

// Les autres attributs (required, maxlength, autocomplete…) vont sur le champ lui-même
defineOptions({ inheritAttrs: false });
defineProps({
  label: { type: String, required: true },
  type: { type: String, default: "text" },
  aide: { type: String, default: "" },
  error: { type: String, default: "" },
  montant: { type: Boolean, default: false }, // montant en CHF : chiffres alignés et clavier numérique
});
const valeur = defineModel({ type: String, default: "" });
const id = useId();
</script>

<template>
  <div class="champ">
    <label :for="id">{{ label }}</label>
    <div class="zone">
      <input
        :id="id"
        v-model="valeur"
        :type="type"
        :inputmode="montant ? 'decimal' : undefined"
        :class="{ num: montant, erreur: error }"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error || aide ? id + '-info' : undefined"
        v-bind="$attrs"
      />
      <span v-if="montant" class="devise num" aria-hidden="true">CHF</span>
    </div>
    <p v-if="error" :id="id + '-info'" class="info rouge">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 7v6M12 16.5v.5" /></svg>
      {{ error }}
    </p>
    <p v-else-if="aide" :id="id + '-info'" class="info">{{ aide }}</p>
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
.zone {
  position: relative;
}
input {
  width: 100%;
  height: 48px;
  padding: 0 var(--space-4);
  border: 1px solid var(--line-2);
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--text);
  font-size: 16px;
}
input.num {
  padding-right: 60px;
}
input.erreur {
  border-color: var(--alerte-ink);
}
.devise {
  position: absolute;
  right: var(--space-4);
  top: 0;
  line-height: 48px;
  font-size: 14px;
  color: var(--mute);
  pointer-events: none;
}
.info {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--mute);
}
.rouge {
  color: var(--alerte-ink);
}
.rouge svg {
  flex: none;
}
</style>
