<!--
  Fichier     : frontend/src/components/layout/PageAcces.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Mise en page des pages publiques (connexion, inscription) : promesse à gauche, formulaire à droite.
-->

<script setup>
import AppLogo from "./AppLogo.vue";
import BaseCard from "../ui/BaseCard.vue";
import ThemeToggle from "../ui/ThemeToggle.vue";
</script>

<template>
  <div class="tete"><AppLogo /><ThemeToggle /></div>
  <div class="acces">
    <div>
      <h1 class="display accroche">Quand pourras-tu acheter <span class="serif">ta maison ?</span></h1>
      <p class="mute">Ajoute tes factures et ton épargne : Oikos calcule l’année où l’achat devient possible.</p>
    </div>
    <BaseCard class="tuile"><slot /></BaseCard>
  </div>
</template>

<style scoped>
.tete {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space-6);
}
.acces {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: var(--space-16);
  min-height: calc(100dvh - 160px);
  padding: var(--space-8) 0;
}
.acces > div > p {
  max-width: 28em;
  margin-top: var(--space-6);
  font-size: 18px;
}
/* Page d'accueil des visiteurs : le titre a toute la place */
.accroche {
  font-size: clamp(38px, 5vw, 64px);
}
.tuile {
  width: 100%;
  max-width: 536px;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}
@media (max-width: 1079px) {
  .acces {
    grid-template-columns: 1fr;
    gap: var(--space-8);
    align-items: start;
  }
}
</style>
