<!--
  Fichier     : frontend/src/views/RegisterView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Inscription : crée le compte puis connecte directement.
-->

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import PageAcces from "../components/layout/PageAcces.vue";
import BaseButton from "../components/ui/BaseButton.vue";
import BaseInput from "../components/ui/BaseInput.vue";
import { useAuthStore } from "../stores/auth";
import { aujourdhui } from "../utils/dates";

const auth = useAuthStore();
const router = useRouter();

const champs = reactive({ firstname: "", lastname: "", email: "", birthdate: "", password: "" });
const erreurs = ref({});
const erreurApi = ref("");
const enCours = ref(false);

async function inscrire() {
  const e = {};
  if (!champs.firstname.trim()) e.firstname = "Indique ton prénom";
  if (!champs.lastname.trim()) e.lastname = "Indique ton nom";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(champs.email)) e.email = "Indique un e-mail complet, comme nom@domaine.ch";
  if (!champs.birthdate) e.birthdate = "Indique une date qui existe";
  if (champs.password.length < 8) e.password = "Choisis au moins 8 caractères";
  erreurs.value = e;
  erreurApi.value = "";
  if (Object.keys(e).length > 0) return;

  enCours.value = true;
  try {
    await auth.register({ ...champs });
    router.push("/");
  } catch (err) {
    erreurApi.value = err.message;
  } finally {
    enCours.value = false;
  }
}
</script>

<template>
  <PageAcces>
    <h2 class="h3">Créer un compte</h2>
    <form class="form" novalidate @submit.prevent="inscrire">
      <BaseInput v-model="champs.firstname" label="Prénom" autocomplete="given-name" maxlength="50" :error="erreurs.firstname" />
      <BaseInput v-model="champs.lastname" label="Nom" autocomplete="family-name" maxlength="50" :error="erreurs.lastname" />
      <BaseInput v-model="champs.email" label="E-mail" type="email" autocomplete="email" :error="erreurs.email" />
      <BaseInput v-model="champs.birthdate" label="Date de naissance" type="date" autocomplete="bday" :max="aujourdhui()" :error="erreurs.birthdate" />
      <BaseInput v-model="champs.password" label="Mot de passe" type="password" autocomplete="new-password" aide="Au moins 8 caractères" :error="erreurs.password" />
      <p v-if="erreurApi" class="alert" role="alert">{{ erreurApi }}</p>
      <BaseButton type="submit" :disabled="enCours">Créer mon compte</BaseButton>
    </form>
    <p>Déjà un compte ? <RouterLink to="/connexion">Connecte-toi</RouterLink></p>
  </PageAcces>
</template>
