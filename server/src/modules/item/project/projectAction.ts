import type { RequestHandler } from "express";
import projectRepository from "./projectRepository";

const add: RequestHandler = async (req, res) => {
  try {
    const {
      bien,
      statut,
      localisation,
      habitants,
      piece,
      superficie,
      contraintes,
      modifications,
      aime,
      eviter,
      ambiance,
      meubles,
      infos,
      budget,
      reseaux,
      confidentialite,
      contact_id,
    } = req.body;

    if (!contact_id) {
      res.status(400).json("Le contact_id est obligatoire");
      return;
    }

    const projectId = await projectRepository.create({
      property_type: bien,
      status: statut,
      location: localisation,
      inhabitants: habitants ? Number(habitants) : null,
      room: piece,
      surface: superficie ? Number(superficie) : null,
      constraints: contraintes
        ? Array.isArray(contraintes)
          ? contraintes
          : [contraintes]
        : [],
      modifications: modifications
        ? Array.isArray(modifications)
          ? modifications
          : [modifications]
        : [],
      likes: aime,
      dislikes: eviter,
      ambiance,
      keep_furniture: meubles,
      additional_info: infos,
      budget,
      social_media_permission: reseaux === "Oui",
      rgpd_consent: confidentialite === "on",
      contact_id: Number(contact_id),
    });

    if (projectId) {
      res.status(201).json({
        message: "Projet créé avec succès",
        projectId,
      });
    } else {
      res.status(404).json("Erreur lors de la création du projet");
    }
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
};

export default { add };