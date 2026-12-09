/**
 * Fichier     : backend/src/controllers/budgetController.js
 * Auteur      : Ruben ten Cate
 * Date        : 11.11.2026
 * Description : Appel du calcul de la répartition 50/30/20.
 */

// Constantes
const userModel = require("../models/userModel");
const chargeModel = require("../models/chargeModel");
const { resumeMensuel } = require("../services/mensualisation");
const { calculerRepartition } = require ("../services/repartition");

// Répartition 50/30/20 du revenu net mensuel de l'utilisateur connecté

async function getRepartition (req, res) {
    // 1. Le revenu net est dans le profil de l'utilisateur connecté
    const user = await userModel.findById(req.userId);
    if (!user) {
        return res.status(404).json({ message: "Utilisateur introuvable"});
    }

    // 2. Sans revenu net (null) ou avec 0, on ne peut pas calculer le pourcentage (400)
    if (!user.monthly_net_income) {
        return res.status(400).json({message: "Renseigne ton revenu net pour calculer la répartition" });
    }

    // 3. Les charges ramenées à un mois, avec le total des besoins et des envies
    const charges = await chargeModel.findAllByUser(req.userId);
    const resume = resumeMensuel(charges);

    // 4. La répartition, comparée à 50/30/20
    return res.status(200).json(calculerRepartition(user.monthly_net_income, resume.total_need, resume.total_want));
}

module.exports = { getRepartition };
