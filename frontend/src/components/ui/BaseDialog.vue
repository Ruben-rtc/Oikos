<!--
  Fichier     : frontend/src/components/ui/BaseDialog.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Fenêtre modale (élément <dialog> natif) : formulaires et confirmations de suppression.
-->

<script setup>
import { onMounted, ref, useId } from "vue";

defineProps({ titre: { type: String, required: true } });
const emit = defineEmits(["fermer"]);

const fenetre = ref(null);
const id = useId();

// showModal() bloque le reste de la page et gère le clavier (Échap, tabulation).
// Le parent affiche la fenêtre avec v-if et la retire quand il reçoit « fermer ».
onMounted(() => fenetre.value.showModal());
</script>

<template>
  <dialog ref="fenetre" :aria-labelledby="id" @cancel.prevent="emit('fermer')">
    <header>
      <h2 :id="id" class="h3">{{ titre }}</h2>
      <button type="button" class="fermer" aria-label="Fermer" @click="emit('fermer')">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </header>
    <slot />
  </dialog>
</template>

<style scoped>
dialog {
  width: min(536px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  padding: var(--space-6);
  border: 1px solid var(--stroke);
  border-radius: var(--radius-xl);
  background: var(--card);
  color: var(--text);
}
dialog::backdrop {
  background: rgb(0 0 0 / 0.5);
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}
.fermer {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--soft);
  color: var(--text);
  cursor: pointer;
}
@media (max-width: 719px) {
  dialog {
    padding: var(--space-5);
  }
}
</style>
