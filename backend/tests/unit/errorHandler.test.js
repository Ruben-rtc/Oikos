/**
 * Fichier     : backend/tests/unit/errorHandler.test.js
 * Auteur      : Ruben ten Cate, avec l'IA (Claude)
 * Date        : 23.12.2026
 * Description : Tests unitaires de la gestion des erreurs (US-13), sans serveur ni base de données.
 */

const test = require("node:test");
const assert = require("node:assert");
const { routeInconnue, errorHandler } = require("../../src/middlewares/errorHandler");
const { verifierCorps } = require("../../src/utils/validation");
const HttpError = require("../../src/utils/HttpError");

// Fausse réponse Express qui retient le statut et le JSON envoyés
function fausseReponse() {
  return {
    status(code) {
      this.code = code;
      return this;
    },
    json(corps) {
      this.corps = corps;
      return this;
    },
  };
}

function traiter(erreur) {
  const res = fausseReponse();
  errorHandler(erreur, {}, res, () => {});
  return res;
}

test("Erreur serveur : 500 sans détail technique", (t) => {
  t.mock.method(console, "error", () => {}); // le détail va dans la console
  const res = traiter(new Error("SELECT * FROM users : mot de passe refusé"));
  assert.strictEqual(res.code, 500);
  assert.deepStrictEqual(res.corps, { message: "Erreur interne du serveur" });
  assert.strictEqual(console.error.mock.callCount(), 1);
});

test("HttpError : son statut et son message", () => {
  const res = traiter(new HttpError(404, "Route introuvable"));
  assert.strictEqual(res.code, 404);
  assert.deepStrictEqual(res.corps, { message: "Route introuvable" });
});

test("JSON mal formé : 400 avec un message clair", () => {
  const res = traiter(Object.assign(new SyntaxError("Unexpected token"), { status: 400, type: "entity.parse.failed" }));
  assert.strictEqual(res.code, 400);
  assert.deepStrictEqual(res.corps, { message: "Le JSON envoyé est mal formé" });
});

test("Doublon refusé par MySQL : 409", () => {
  const res = traiter(Object.assign(new Error("Duplicate entry"), { code: "ER_DUP_ENTRY" }));
  assert.strictEqual(res.code, 409);
});

test("Route inconnue : transmet une erreur 404", () => {
  let erreur;
  routeInconnue({}, {}, (e) => (erreur = e));
  assert.strictEqual(erreur.status, 404);
});

test("Corps absent : remplacé par un objet vide", () => {
  const req = {};
  verifierCorps(req, {}, () => {});
  assert.deepStrictEqual(req.body, {});
});

test("Liste, objet ou nombre à la place d'un texte : 400", () => {
  for (const body of [[], { email: { id: 1 } }, { label: ["a"] }, { password: 12345678 }]) {
    assert.throws(() => verifierCorps({ body }, {}, () => {}), { status: 400 });
  }
});
