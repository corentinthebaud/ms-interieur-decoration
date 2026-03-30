import express from "express";
import contactAction from "./modules/item/contact/contactAction";
import upload from "./upload";

const router = express.Router();

/* formulaire complet */
router.post("/contact", upload.array("documents", 5), contactAction.add);

export default router;