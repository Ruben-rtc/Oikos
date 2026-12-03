/**
 * Fichier     : backend/src/controllers/authController.js
 * Auteur      : Ruben ten Cate
 * Date        : 25.11.2026
 * Description : Logique de l'inscription (bcrypt) et de la connexion (JWT).
 */

// TODO : register -> valider, hacher le mot de passe (bcrypt), créer l'utilisateur
// TODO : login    -> vérifier e-mail + mot de passe, générer le token JWT

// Le fichier "cerveau" des données sql

// Import de userModel
const userModel = require("../models/userModel");
// Import du module bcrypt
const bcrypt = require("bcrypt");

// Import du module jsonwebtoken
const jwt = require("jsonwebtoken");

async function register(req, res) {
  const { firstname, lastname, email, birthdate, password } = req.body;

  // Vérification de tous les champs remplis
  if (!firstname || !lastname || !email || !birthdate || !password) {
    return res.status(400).json({
      message:
        "Tous les champs sont obligatoires : prénom, nom, e-mail, date de naissance, mot de passe",
    });
  }

  // Vérification du format de l'email
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formatEmail.test(email)) {
    return res
      .status(400)
      .json({ message: "L'email est invalide (exemple : nom@domaine.ch)" });
  }
  // Vérification : Le mot de passe doit faire au moins 8 caractères
  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: "Le mot de passe doit faire au moins 8 caractères" });
  }

  // Vérification : la date de naissance doit être une date valide
  if (isNaN(Date.parse(birthdate))) {
    return res.status(400).json({
      message: "La date de naissance n'est pas valide (format : AAAA-MM-JJ)",
    });
  }

  // Vérification : la date de naissance doit être au format YYYY-MM-DD
  if (new Date(birthdate).toISOString().slice(0, 10) !== birthdate) {
    return res.status(400).json({
      message: "La date de naissance n'est pas valide (format : AAAA-MM-JJ)",
    });
  }

  // Vérification : l'email ne doit pas être déjà utilisé
  const utilisateurExistant = await userModel.findByEmail(email);

  if (utilisateurExistant) {
    return res.status(409).json({ message: "Cet e-mail est déjà utilisé" });
  }

  // Hacher le mot de passe (jamais en clair dans la base de données)
  const hashedPassword = await bcrypt.hash(password, 10);

  // Enregistrer l'utilisateur
  const id = await userModel.create(
    firstname,
    lastname,
    email,
    birthdate,
    hashedPassword,
  );

  // Répondre avec l'utilisateur crée, sans le mot de passe
  return res.status(201).json({ id, firstname, lastname, email, birthdate });
}

async function login(req, res) {
  const { email, password } = req.body;

  // Vérification : les deux champs sont remplis
  if (!email || !password) {
    return res.status(400).json({ message: "Les deux champs sont obligatoires : e-mail et mot de passe" });
  }

  // Recherche de l'utilisateur par son e-mail
  const utilisateur = await userModel.findByEmail(email);

  if (!utilisateur) {
    return res
      .status(401)
      .json({ message: "E-mail ou mot de passe incorrect." });
  }

  // Vérification du mot de passe
  const isMatch = await bcrypt.compare(password, utilisateur.password);

  if (!isMatch) {
    return res
      .status(401)
      .json({ message: "E-mail ou mot de passe incorrect." });
  }

  // Génération du token JWT
  const token = jwt.sign(
    { id: utilisateur.id},
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
  );
  // Répondre avec le token
  return res.json({ token });
}

module.exports = { register, login };
