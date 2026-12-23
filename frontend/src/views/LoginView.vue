<!--
  Fichier     : frontend/src/views/LoginView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Connexion, et entrée dans la démo sans compte.
-->

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import PageAcces from "../components/layout/PageAcces.vue";
import BaseButton from "../components/ui/BaseButton.vue";
import BaseInput from "../components/ui/BaseInput.vue";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const route = useRoute();
const router = useRouter();

const email = ref("");
const motDePasse = ref("");
const erreur = ref("");
const enCours = ref(false);

async function connecter() {
  if (!email.value || !motDePasse.value) {
    erreur.value = "Indique ton e-mail et ton mot de passe.";
    return;
  }
  enCours.value = true;
  erreur.value = "";
  try {
    await auth.login(email.value.trim(), motDePasse.value);
    // Retour à la page demandée avant la connexion (le « / » garantit une page d'Oikos)
    const suite = String(route.query.suite ?? "/");
    router.push(suite.startsWith("/") ? suite : "/");
  } catch (e) {
    erreur.value = e.message;
  } finally {
    enCours.value = false;
  }
}

function essayer() {
  auth.entrerEnDemo();
  router.push("/");
}
</script>

<template>
  <PageAcces>
    <h2 class="h3">Connexion</h2>
    <p v-if="route.query.expiree" class="alert attention" role="status">Ta session a expiré. Reconnecte-toi pour continuer.</p>
    <form class="form" novalidate @submit.prevent="connecter">
      <BaseInput v-model="email" label="E-mail" type="email" autocomplete="email" />
      <BaseInput v-model="motDePasse" label="Mot de passe" type="password" autocomplete="current-password" />
      <p v-if="erreur" class="alert" role="alert">{{ erreur }}</p>
      <BaseButton type="submit" :disabled="enCours">Se connecter</BaseButton>
    </form>
    <p>Pas encore de compte ? <RouterLink to="/inscription">Crée-le</RouterLink></p>
    <div class="demo">
      <p class="mute">Tu veux juste voir ? La démo marche sans compte, avec des données fictives.</p>
      <BaseButton variant="secondaire" @click="essayer">Essayer la démo</BaseButton>
    </div>
  </PageAcces>
</template>

<style scoped>
.demo {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-3);
  padding-top: var(--space-5);
  border-top: 1px solid var(--stroke);
}
</style>
