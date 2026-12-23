<!--
  Fichier     : frontend/src/views/ProfileView.vue
  Auteur      : Ruben ten Cate, avec l'IA (Claude)
  Date        : 23.12.2026
  Note        : Hors périmètre du module, généré par l'IA (Claude)
  Description : Profil : identité, revenus, déconnexion et suppression du compte.
-->

<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import BaseButton from "../components/ui/BaseButton.vue";
import BaseCard from "../components/ui/BaseCard.vue";
import BaseInput from "../components/ui/BaseInput.vue";
import ConfirmDialog from "../components/ui/ConfirmDialog.vue";
import ErreurChargement from "../components/ui/ErreurChargement.vue";
import { useAuthStore } from "../stores/auth";
import { aujourdhui } from "../utils/dates";
import { lireMontant } from "../utils/format";
import { useChargement } from "../utils/chargement";

const auth = useAuthStore();
const router = useRouter();

const champs = reactive({ firstname: "", lastname: "", email: "", birthdate: "", net: "", brut: "" });
const { enCours, erreur, relancer } = useChargement(async () => {
  await auth.chargerProfil();
  const { firstname, lastname, email, birthdate, monthly_net_income, annual_gross_income } = auth.user;
  Object.assign(champs, {
    firstname,
    lastname,
    email,
    birthdate: birthdate?.slice(0, 10) ?? "",
    net: monthly_net_income === null ? "" : String(monthly_net_income),
    brut: annual_gross_income === null ? "" : String(annual_gross_income),
  });
});

const erreurs = ref({});
const erreurApi = ref("");
const enregistre = ref(false);
const envoi = ref(false);
const confirmer = ref(false);

async function enregistrer() {
  // Un revenu vide est permis (null) ; sinon c'est un nombre positif
  const net = lireMontant(champs.net);
  const brut = lireMontant(champs.brut);
  const e = {};
  if (!champs.firstname.trim()) e.firstname = "Indique ton prénom";
  if (!champs.lastname.trim()) e.lastname = "Indique ton nom";
  if (!champs.email.trim()) e.email = "Indique ton e-mail";
  if (!champs.birthdate) e.birthdate = "Indique une date qui existe";
  if (net !== null && !(net >= 0)) e.net = "Indique un montant, par exemple 6500";
  if (brut !== null && !(brut >= 0)) e.brut = "Indique un montant, par exemple 90000";
  erreurs.value = e;
  erreurApi.value = "";
  enregistre.value = false;
  if (Object.keys(e).length > 0) return;

  envoi.value = true;
  try {
    await auth.modifierProfil({
      firstname: champs.firstname.trim(),
      lastname: champs.lastname.trim(),
      email: champs.email.trim(),
      birthdate: champs.birthdate,
      monthly_net_income: net,
      annual_gross_income: brut,
    });
    enregistre.value = true;
  } catch (err) {
    erreurApi.value = err.message;
  } finally {
    envoi.value = false;
  }
}

function deconnecter() {
  auth.logout();
  router.push("/connexion");
}

async function supprimer() {
  await auth.supprimerCompte();
  router.push("/connexion");
}
</script>

<template>
  <div class="page-head">
    <h1 class="page-title">Ton <span class="serif">profil.</span></h1>
    <BaseButton variant="secondaire" @click="deconnecter">{{ auth.estDemo ? "Quitter la démo" : "Se déconnecter" }}</BaseButton>
  </div>

  <ErreurChargement v-if="erreur" :message="erreur" @reessayer="relancer" />
  <div v-else-if="enCours" class="skeleton bloc" aria-busy="true"></div>

  <form v-else novalidate @submit.prevent="enregistrer">
    <div class="bento">
      <BaseCard label="Identité" class="span-6">
        <div class="form champs">
          <BaseInput v-model="champs.firstname" label="Prénom" autocomplete="given-name" maxlength="50" :error="erreurs.firstname" />
          <BaseInput v-model="champs.lastname" label="Nom" autocomplete="family-name" maxlength="50" :error="erreurs.lastname" />
          <BaseInput v-model="champs.email" label="E-mail" type="email" autocomplete="email" :error="erreurs.email" />
          <BaseInput v-model="champs.birthdate" label="Date de naissance" type="date" :max="aujourdhui()" :error="erreurs.birthdate" />
        </div>
      </BaseCard>
      <BaseCard label="Revenus" :delai="80" class="span-6">
        <div class="form champs">
          <BaseInput v-model="champs.net" label="Revenu net par mois" montant aide="Sert à voir où va ton revenu et combien tu peux épargner." :error="erreurs.net" />
          <BaseInput v-model="champs.brut" label="Revenu brut par an" montant aide="Sert à vérifier que le logement ne dépasse pas un tiers de ton revenu." :error="erreurs.brut" />
          <p v-if="erreurApi" class="alert" role="alert">{{ erreurApi }}</p>
          <div class="form-actions">
            <BaseButton type="submit" variant="secondaire" :disabled="envoi">Enregistrer le profil</BaseButton>
          </div>
          <p role="status" class="mute">{{ enregistre ? "Profil enregistré." : "" }}</p>
        </div>
      </BaseCard>
    </div>
    <BaseButton v-if="!auth.estDemo" variant="discret-danger" class="supprimer" @click="confirmer = true">Supprimer mon compte</BaseButton>
  </form>

  <ConfirmDialog v-if="confirmer" titre="Supprimer ton compte ?" bouton="Supprimer mon compte" :action="supprimer" @fermer="confirmer = false">
    Ton profil, tes catégories, tes charges et tes objectifs seront supprimés définitivement.
  </ConfirmDialog>
</template>

<style scoped>
.bloc {
  min-height: 420px;
}
.champs {
  margin-top: var(--space-5);
}
.supprimer {
  margin-top: var(--space-4);
}
</style>
