import type { Request } from "express";
import multer from "multer";

type MulterFile = {
  originalname: string;
  mimetype: string;
};

type FileFilterCallback = (error: Error | null, acceptFile?: boolean) => void;

const storage = multer.memoryStorage();

const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 5,
  },

  fileFilter: (
    req: Request,
    file: MulterFile,
    cb: FileFilterCallback,
  ) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Seuls les fichiers PDF sont autorisés"));
    }
  },
});

export default upload;