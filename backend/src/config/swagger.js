/**
 * Fichier     : backend/src/config/swagger.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Note        : Hors périmètre du module, généré par l'IA (Claude)
 * Description : Documentation de l'API, générée depuis les commentaires @openapi des routes.
 */

const path = require("path");
const swaggerJsdoc = require("swagger-jsdoc");

// Les fichiers à lire (avec des « / », même sous Windows)
const ROUTES = path.join(__dirname, "../routes/*.js").replace(/\\/g, "/");

// Raccourcis pour décrire les champs
const texte = (example) => ({ type: "string", example });
const nombre = (example) => ({ type: "number", example });
const entier = (example) => ({ type: "integer", example });
const date = (example) => ({ type: "string", format: "date", example });
const objet = (properties, required) => ({ type: "object", properties, ...(required && { required }) });
const liste = (nom) => ({ type: "array", items: { $ref: "#/components/schemas/" + nom } });

// Toutes les erreurs ont la même forme : { message }
const erreur = (description, example) => ({
  description,
  content: { "application/json": { schema: objet({ message: texte(example) }) } },
});

const frequence = { type: "integer", enum: [1, 3, 6, 12], example: 1 };
const typeCategorie = { type: "string", enum: ["need", "want"], example: "need" };

// Champs communs aux charges, avec leur catégorie
const chargeCalculee = {
  id: entier(3),
  label: texte("Loyer"),
  amount: nombre(1850),
  frequency_months: frequence,
  category_name: texte("Logement"),
  category_type: typeCategorie,
};
const champsObjectif = {
  label: texte("Appartement à Yverdon"),
  price: nombre(720000),
  current_savings: nombre(92000),
  monthly_savings: nombre(700),
  is_main: { type: "boolean", example: true },
};
const champsProfil = {
  firstname: texte("Alex"),
  lastname: texte("Martin"),
  email: texte("alex@exemple.ch"),
  birthdate: date("1996-05-14"),
};
const revenus = {
  monthly_net_income: { type: "number", nullable: true, example: 8200 },
  annual_gross_income: { type: "number", nullable: true, example: 118000 },
};
const part = objet({
  amount: nombre(3450.52),
  percent: nombre(42.08),
  ideal_percent: nombre(50),
  ideal_amount: nombre(4100),
});

module.exports = swaggerJsdoc({
  failOnErrors: true, // un commentaire mal écrit se voit tout de suite
  apis: [ROUTES],
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API Oikos",
      version: "1.0.0",
      description:
        "Budget et projection d'achat immobilier.\n\n" +
        "**Pour essayer les routes :** crée un compte avec `POST /auth/register`, connecte-toi avec " +
        "`POST /auth/login`, copie le `token`, puis colle-le dans le bouton **Authorize**.",
    },
    servers: [{ url: "/", description: "Ce serveur" }],
    tags: [
      { name: "Authentification", description: "Inscription et connexion, sans token" },
      { name: "Profil", description: "Le compte de l'utilisateur connecté" },
      { name: "Catégories", description: "Besoins (need) et envies (want)" },
      { name: "Charges", description: "Factures, coût mensuel et échéances" },
      { name: "Budget", description: "Règle 50/30/20" },
      { name: "Objectifs", description: "Objectifs d'achat et projection" },
    ],
    // Par défaut, toutes les routes demandent un token
    security: [{ token: [] }],
    components: {
      securitySchemes: { token: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
      parameters: {
        id: { name: "id", in: "path", required: true, description: "Identifiant", schema: { type: "integer" } },
      },
      responses: {
        Invalide: erreur("Données manquantes ou invalides", "Champs obligatoires manquants"),
        NonConnecte: erreur("Token absent, invalide ou expiré", "Token invalide ou expiré"),
        MauvaisIdentifiants: erreur("E-mail ou mot de passe faux", "E-mail ou mot de passe incorrect."),
        Introuvable: erreur("L'élément n'existe pas ou n'est pas à toi", "Charge introuvable"),
        Doublon: erreur("L'élément existe déjà", "Charge déjà existante"),
        Supprime: erreur("Élément supprimé", "Charge supprimée"),
      },
      schemas: {
        Inscription: objet({ ...champsProfil, password: { type: "string", format: "password", minLength: 8 } }, [
          "firstname", "lastname", "email", "birthdate", "password",
        ]),
        CompteCree: objet({ id: entier(1), ...champsProfil }),
        Connexion: objet({ email: texte("alex@exemple.ch"), password: { type: "string", format: "password" } }, [
          "email", "password",
        ]),
        ProfilSaisi: objet({ ...champsProfil, ...revenus }, ["firstname", "lastname", "email", "birthdate"]),
        Profil: objet({ id: entier(1), ...champsProfil, ...revenus }),
        CategorieSaisie: objet({ name: { ...texte("Logement"), maxLength: 100 }, type: typeCategorie }, ["name", "type"]),
        Categorie: objet({ id: entier(5), name: texte("Logement"), type: typeCategorie }),
        CategorieDetail: objet({
          id: entier(5), name: texte("Logement"), type: typeCategorie, expense_count: entier(3),
        }),
        CategorieSupprimee: objet({ message: texte("Catégorie supprimée"), expense_count: entier(3) }),
        ChargeSaisie: objet(
          {
            label: { ...texte("Loyer"), maxLength: 50 },
            amount: nombre(1850),
            frequency_months: frequence,
            reference_date: date("2026-01-01"),
            category_id: entier(5),
          },
          ["label", "amount", "frequency_months", "reference_date", "category_id"],
        ),
        ChargeEnregistree: objet({
          id: entier(3), label: texte("Loyer"), amount: nombre(1850), frequency_months: frequence,
          reference_date: date("2026-01-01"), category_id: entier(5),
        }),
        Charge: objet({ ...chargeCalculee, reference_date: date("2026-01-01"), category_id: entier(5) }),
        ChargeMensuelle: objet({ ...chargeCalculee, monthly_cost: nombre(1850) }),
        Mensuel: objet({
          charges: liste("ChargeMensuelle"), total: nombre(4095.25), total_need: nombre(3450.52), total_want: nombre(644.73),
        }),
        Echeance: objet({ ...chargeCalculee, next_due_date: date("2027-01-01"), days_left: entier(9) }),
        Echeances: objet({
          from: date("2026-12-23"), to: date("2027-01-22"), charges: liste("Echeance"), total: nombre(4246.5),
        }),
        Repartition: objet({
          monthly_net_income: nombre(8200),
          needs: part,
          wants: part,
          savings: part,
          warning: { type: "string", nullable: true, description: "Message si les dépenses dépassent le revenu" },
        }),
        ObjectifSaisi: objet(champsObjectif, ["label", "price", "current_savings", "monthly_savings"]),
        Objectif: objet({ id: entier(2), ...champsObjectif }),
        Objectifs: objet({
          goals: liste("Objectif"),
          total_monthly_savings: nombre(700),
          savings_capacity: { type: "number", nullable: true, example: 4104.75 },
          warning: { type: "string", nullable: true, description: "Message si les objectifs dépassent la capacité d'épargne" },
        }),
        Scenario: objet({
          rate_percent: nombre(2),
          equity_year: { type: "integer", nullable: true, description: "Année où les 20 % sont réunis", example: 2032 },
          theoretical_annual_cost: { type: "number", nullable: true, example: 37000 },
          income_share_percent: { type: "number", nullable: true, example: 31.4 },
          third_rule_ok: { type: "boolean", nullable: true, example: true },
          purchase_year: { type: "integer", nullable: true, description: "Année d'achat possible", example: 2032 },
          age: { type: "integer", nullable: true, example: 36 },
          at_retirement_age: { type: "boolean", nullable: true, example: false },
          message: { type: "string", nullable: true },
          series: {
            type: "array",
            items: objet({
              year: entier(2026), savings: nombre(92000), contributions: nombre(92000), interest: nombre(0),
            }),
          },
        }),
        Projection: objet({
          goal: objet({ id: entier(2), label: texte("Appartement à Yverdon"), price: nombre(720000) }),
          start_year: entier(2026),
          equity_target: nombre(144000),
          scenarios: {
            type: "object",
            description: "Un résultat par scénario",
            additionalProperties: { $ref: "#/components/schemas/Scenario" },
          },
          investments: {
            type: "object",
            description: "Hors périmètre : compte, obligations et actions, avec un rendement bas, moyen et haut",
            additionalProperties: {
              type: "object",
              additionalProperties: { $ref: "#/components/schemas/Scenario" },
            },
          },
        }),
      },
    },
  },
});
