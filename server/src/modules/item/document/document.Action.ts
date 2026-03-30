import type { RequestHandler } from "express";
import documentRepository from "./documentRepository";

type UploadedFile = {
  path: string;
  originalname: string;
  mimetype: string;
  size: number;
};

const add: RequestHandler = async (req, res) => {
  try {
    const { project_id } = req.body;
    const files = (req as typeof req & { files?: UploadedFile[] }).files;

    if (!project_id || Number.isNaN(Number(project_id))) {
      res.status(400).json("project_id invalide ou manquant");
      return;
    }

    if (!files || files.length === 0) {
      res.status(400).json("Aucun fichier envoyé");
      return;
    }

    const documents = files.map((file) => ({
      file_path: file.path,
      original_name: file.originalname,
      mime_type: file.mimetype,
      file_size: file.size,
      project_id: Number(project_id),
    }));

    const inserted = await documentRepository.createMany(documents);

    res.status(201).json({
      message: "Documents enregistrés avec succès",
      insertedIds: inserted,
    });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};

export default { add };