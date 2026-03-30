import type { RequestHandler } from "express";

import databaseClient from "../../../../database/client";

import contactRepository from "./contactRepository";
import projectRepository from "../project/projectRepository";
import sendContactMail from "../../../sendContactMail";

type UploadedFile = {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
};

const add: RequestHandler = async (req, res) => {
  const connection = await databaseClient.getConnection();

  try {
    const {
      nom,
      prenom,
      email,
      telephone,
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
    } = req.body;

    const files = (req as typeof req & { files?: UploadedFile[] }).files || [];

    /* validation */

    if (!nom || !prenom || !email) {
      res.status(400).json("Champs obligatoires manquants");
      return;
    }

    if (!confidentialite) {
      res.status(400).json("Consentement RGPD obligatoire");
      return;
    }

    const existingContact = await contactRepository.findRecentByEmail(email);

    if (existingContact) {
      res
        .status(429)
        .json(
          "Une demande a déjà été envoyée avec cette adresse email récemment.",
        );
      return;
    }

    /* transaction SQL */

    await connection.beginTransaction();

    /* création contact */

    const contactId = await contactRepository.create({
      firstname: prenom,
      lastname: nom,
      email,
      phone_number: telephone,
    });

    if (!contactId) {
      throw new Error("Erreur création contact");
    }

    /* conversion checkbox */

    const constraintsArray = contraintes
      ? Array.isArray(contraintes)
        ? contraintes
        : [contraintes]
      : [];

    const modificationsArray = modifications
      ? Array.isArray(modifications)
        ? modifications
        : [modifications]
      : [];

    /* création projet */

    const projectId = await projectRepository.create({
      property_type: bien || null,
      status: statut || null,
      location: localisation || null,
      inhabitants: habitants ? Number(habitants) : null,
      room: piece || null,
      surface: superficie ? Number(superficie) : null,
      constraints: constraintsArray,
      modifications: modificationsArray,
      likes: aime || null,
      dislikes: eviter || null,
      ambiance: ambiance || null,
      keep_furniture: meubles || null,
      additional_info: infos || null,
      budget: budget || null,
      social_media_permission: reseaux === "Oui",
      rgpd_consent: confidentialite === "on",
      contact_id: contactId,
    });

    if (!projectId) {
      throw new Error("Erreur création projet");
    }

    /* documents pour email uniquement */

    const documentsForMail =
      files.length > 0
        ? files.map((file) => ({
            original_name: file.originalname,
            mime_type: file.mimetype,
            file_size: file.size,
            buffer: file.buffer,
          }))
        : [];

    /* commit SQL */

    await connection.commit();

    /* email */

    try {
      await sendContactMail({
        firstname: prenom,
        lastname: nom,
        email,
        phone_number: telephone,
        property_type: bien,
        status: statut,
        location: localisation,
        inhabitants: habitants ? Number(habitants) : null,
        room: piece,
        surface: superficie ? Number(superficie) : null,
        constraints: constraintsArray,
        modifications: modificationsArray,
        likes: aime,
        dislikes: eviter,
        ambiance,
        keep_furniture: meubles,
        additional_info: infos,
        budget,
        social_media_permission: reseaux === "Oui",
        documents: documentsForMail,
      });
    } catch (error) {
      console.error("Erreur envoi email :", error);
    }

    res.status(201).json({
      message: "Demande envoyée avec succès",
      contactId,
      projectId,
    });
  } catch (err) {
    await connection.rollback();

    console.error(err);

    res.status(500).json("Erreur serveur");
  } finally {
    connection.release();
  }
};

export default { add };