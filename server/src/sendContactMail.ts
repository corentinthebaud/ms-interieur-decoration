import nodemailer from "nodemailer";

type ContactMailData = {
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: string;

  property_type?: string;
  status?: string;
  location?: string;
  inhabitants?: number | null;
  room?: string;
  surface?: number | null;

  constraints?: string[];
  modifications?: string[];

  likes?: string;
  dislikes?: string;
  ambiance?: string;
  keep_furniture?: string;
  additional_info?: string;
  budget?: string;

  social_media_permission?: boolean;

  documents?: {
    original_name?: string;
    mime_type?: string;
    file_size?: number | null;
    buffer: Buffer;
  }[];
};

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

const sendContactMail = async (data: ContactMailData) => {
  const html = `
    <h2>Nouvelle demande de projet</h2>

    <h3>Contact</h3>
    <p><strong>Nom :</strong> ${data.lastname}</p>
    <p><strong>Prénom :</strong> ${data.firstname}</p>
    <p><strong>Email :</strong> ${data.email}</p>
    <p><strong>Téléphone :</strong> ${data.phone_number || "-"}</p>

    <h3>Projet</h3>
    <p><strong>Type de bien :</strong> ${data.property_type || "-"}</p>
    <p><strong>Statut :</strong> ${data.status || "-"}</p>
    <p><strong>Localisation :</strong> ${data.location || "-"}</p>
    <p><strong>Habitants :</strong> ${data.inhabitants ?? "-"}</p>
    <p><strong>Pièce :</strong> ${data.room || "-"}</p>
    <p><strong>Superficie :</strong> ${data.surface ?? "-"} m²</p>

    <h3>Contraintes</h3>
    <p>${data.constraints?.length ? data.constraints.join(", ") : "-"}</p>

    <h3>Modifications souhaitées</h3>
    <p>${data.modifications?.length ? data.modifications.join(", ") : "-"}</p>

    <h3>Préférences</h3>
    <p><strong>Aime :</strong> ${data.likes || "-"}</p>
    <p><strong>À éviter :</strong> ${data.dislikes || "-"}</p>
    <p><strong>Ambiance :</strong> ${data.ambiance || "-"}</p>
    <p><strong>Meubles à garder :</strong> ${data.keep_furniture || "-"}</p>
    <p><strong>Informations complémentaires :</strong> ${data.additional_info || "-"}</p>
    <p><strong>Budget :</strong> ${data.budget || "-"}</p>

    <h3>Réseaux sociaux</h3>
    <p><strong>Autorisation :</strong> ${
      data.social_media_permission ? "Oui" : "Non"
    }</p>

    <h3>Documents</h3>
    <ul>
      ${
        data.documents?.length
          ? data.documents
              .map(
                (doc) =>
                  `<li>${doc.original_name || "Document"}${
                    doc.file_size
                      ? ` - ${Math.round(doc.file_size / 1024)} Ko`
                      : ""
                  }</li>`,
              )
              .join("")
          : "<li>Aucun document</li>"
      }
    </ul>
  `;

  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: process.env.MAIL_TO,
    subject: "Nouvelle demande depuis le formulaire",
    html,

    attachments: data.documents?.length
      ? data.documents.map((doc) => ({
          filename: doc.original_name || "document.pdf",
          content: doc.buffer,
          contentType: doc.mime_type || "application/pdf",
        }))
      : [],
  });
};

export default sendContactMail;