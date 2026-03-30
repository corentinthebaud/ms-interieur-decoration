import React, { useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import "./Contact.css";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 Mo

const Contact: React.FC = () => {
  const [documents, setDocuments] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const selectedFiles = Array.from(e.target.files);
    const validFiles: File[] = [];

    selectedFiles.forEach((file) => {
      if (file.type !== "application/pdf") {
        toast.error(`"${file.name}" n'est pas un fichier PDF.`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        toast.error(
          `Le fichier "${file.name}" dépasse la taille maximale autorisée de 5 Mo.`,
        );
        return;
      }

      validFiles.push(file);
    });

    setDocuments((prev) => {
      const existingKeys = new Set(
        prev.map((file) => `${file.name}-${file.size}-${file.lastModified}`),
      );

      const newUniqueFiles = validFiles.filter((file) => {
        const key = `${file.name}-${file.size}-${file.lastModified}`;
        return !existingKeys.has(key);
      });

      return [...prev, ...newUniqueFiles];
    });

    e.target.value = "";
  };

  const removeFile = (indexToRemove: number) => {
    setDocuments((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const bien = formData.get("bien");
    const statut = formData.get("statut");
    const reseaux = formData.get("reseaux");

    if (!bien) {
      toast.error("Veuillez sélectionner le type de bien.");
      return;
    }

    if (!statut) {
      toast.error("Veuillez préciser votre statut.");
      return;
    }

    if (!reseaux) {
      toast.error(
        "Veuillez indiquer si vous acceptez la publication sur les réseaux sociaux.",
      );
      return;
    }

    documents.forEach((file) => {
      formData.append("documents", file);
    });

    const toastId = toast.loading("Envoi du formulaire...");

    try {
      setIsSubmitting(true);

      const response = await fetch("http://localhost:3310/api/contact", {
        method: "POST",
        body: formData,
      });

      const contentType = response.headers.get("content-type");
      let result: unknown = null;

      if (contentType?.includes("application/json")) {
        result = await response.json();
      } else {
        result = await response.text();
      }

      if (!response.ok) {
        let errorMessage = "Erreur lors de l'envoi du formulaire.";

        if (typeof result === "string") {
          errorMessage = result;
        } else if (
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
        ) {
          errorMessage = result.message;
        }

        if (
          errorMessage.includes("File too large") ||
          errorMessage.includes("LIMIT_FILE_SIZE")
        ) {
          errorMessage =
            "Un ou plusieurs fichiers dépassent la taille maximale autorisée (5 Mo).";
        }

        throw new Error(errorMessage);
      }

      toast.update(toastId, {
        render: "Formulaire envoyé avec succès 🎉",
        type: "success",
        isLoading: false,
        autoClose: 4000,
        closeOnClick: true,
      });

      form.reset();
      setDocuments([]);
    } catch (error) {
      console.error(error);

      let message =
        error instanceof Error
          ? error.message
          : "Une erreur est survenue pendant l'envoi du formulaire.";

      if (
        message.includes("File too large") ||
        message.includes("LIMIT_FILE_SIZE")
      ) {
        message =
          "Un ou plusieurs fichiers dépassent la taille maximale autorisée (5 Mo).";
      }

      toast.update(toastId, {
        render: message,
        type: "error",
        isLoading: false,
        autoClose: 5000,
        closeOnClick: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-page">
      <h1 className="contact-title">Votre demande</h1>
      <p className="form-note">Les champs marqués d’un * sont obligatoires.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="row">
          <div className="field">
            <label htmlFor="nom">Nom *</label>
            <input type="text" id="nom" name="nom" required />
          </div>

          <div className="field">
            <label htmlFor="prenom">Prénom *</label>
            <input type="text" id="prenom" name="prenom" required />
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label htmlFor="email">Adresse mail *</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="field">
            <label htmlFor="telephone">Téléphone</label>
            <input type="tel" id="telephone" name="telephone" />
          </div>
        </div>

        <div className="row section-row">
          <div className="column">
            <label className="group-label">Quel est votre bien ? *</label>
            <div className="radio-group">
              <label>
                <input type="radio" name="bien" value="Appartement" required />
                Appartement
              </label>
              <label>
                <input type="radio" name="bien" value="Maison" />
                Maison
              </label>
              <label>
                <input type="radio" name="bien" value="Autre" />
                Autre
              </label>
            </div>
          </div>

          <div className="column">
            <label className="group-label">
              Êtes-vous locataire ou propriétaire ? *
            </label>
            <div className="radio-group">
              <label>
                <input type="radio" name="statut" value="Locataire" required />
                Locataire
              </label>
              <label>
                <input type="radio" name="statut" value="Propriétaire" />
                Propriétaire
              </label>
            </div>
          </div>
        </div>

        <div className="field section-block">
          <label>Dans quelle ville / pays se situe votre bien ? *</label>
          <input
            type="text"
            name="localisation"
            placeholder="Ex : Lyon, France"
            required
          />
        </div>

        <div className="field section-block">
          <label>Combien d'habitants y a-t-il dans le logement ?</label>
          <input type="number" name="habitants" min="1" placeholder="Ex : 3" />
        </div>

        <div className="row section-row">
          <div className="field">
            <label>Quelle est la pièce à modifier ? *</label>
            <input type="text" name="piece" required />
          </div>

          <div className="field">
            <label>Quelle est sa superficie ?</label>
            <div className="input-unit">
              <input
                type="number"
                name="superficie"
                min="1"
                placeholder="Ex : 25"
              />
              <span>m²</span>
            </div>
          </div>
        </div>

        <div className="column section-block">
          <label className="group-label">
            D&apos;après vous, quelles sont les contraintes de la pièce ?
          </label>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" name="contraintes" value="Luminosité" />
              Luminosité
            </label>
            <label>
              <input
                type="checkbox"
                name="contraintes"
                value="Peu fonctionnelle"
              />
              Peu fonctionnelle
            </label>
            <label>
              <input
                type="checkbox"
                name="contraintes"
                value="Manque de place"
              />
              Manque de place
            </label>
            <label>
              <input
                type="checkbox"
                name="contraintes"
                value="Manque de rangement"
              />
              Manque de rangement
            </label>
            <label>
              <input type="checkbox" name="contraintes" value="Meuble ancien" />
              Meuble ancien
            </label>
            <label>
              <input type="checkbox" name="contraintes" value="Aucune" />
              Aucune
            </label>
          </div>
        </div>

        <div className="column section-block">
          <label className="group-label">Modifications attendues</label>
          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="modifications"
                value="Revêtement sol"
              />
              Revêtement du sol
            </label>
            <label>
              <input
                type="checkbox"
                name="modifications"
                value="Peintures murales"
              />
              Peintures murales
            </label>
            <label>
              <input type="checkbox" name="modifications" value="Agencement" />
              Agencement de la pièce
            </label>
            <label>
              <input type="checkbox" name="modifications" value="Cloison" />
              Cloisonner l&apos;espace
            </label>
            <label>
              <input type="checkbox" name="modifications" value="Mobilier" />
              Achats mobiliers
            </label>
            <label>
              <input
                type="checkbox"
                name="modifications"
                value="Home staging"
              />
              Home staging
            </label>
          </div>
        </div>

        <div className="field section-block">
          <label>Ce que vous aimez (couleurs, matières, etc.)</label>
          <textarea name="aime" />
        </div>

        <div className="field section-block">
          <label>Ce que vous déplaît ou à absolument éviter</label>
          <textarea name="eviter" />
        </div>

        <div className="row section-row">
          <div className="field">
            <label>Ambiance souhaitée ?</label>
            <input type="text" name="ambiance" />
          </div>

          <div className="field">
            <label>Souhaitez-vous garder des meubles ?</label>
            <input type="text" name="meubles" />
          </div>
        </div>

        <div className="field section-block">
          <label>Autres informations importantes à préciser ?</label>
          <textarea name="infos" />
        </div>

        <div className="field section-block">
          <label>Quel est votre budget pour ce projet ?</label>
          <input type="number" name="budget" min="1" placeholder="Ex : 500" />
        </div>

        <div className="field section-block">
          <label htmlFor="documents">
            Joindre des plans ou documents (PDF uniquement, max 5 Mo par
            fichier)
          </label>
          <input
            type="file"
            id="documents"
            accept=".pdf,application/pdf"
            multiple
            onChange={handleFilesChange}
          />

          {documents.length > 0 && (
            <div className="file-list">
              <p className="file-list-title">Documents sélectionnés :</p>
              <ul>
                {documents.map((file, index) => (
                  <li
                    key={`${file.name}-${file.size}-${index}`}
                    className="file-item"
                  >
                    <span className="file-name">
                      {file.name} ({(file.size / 1024 / 1024).toFixed(2)} Mo)
                    </span>
                    <button
                      type="button"
                      className="remove-file-btn"
                      onClick={() => removeFile(index)}
                    >
                      Supprimer
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="column section-block">
          <label className="group-label">
            Autorisation à mettre le projet sur les réseaux sociaux : *
          </label>
          <div className="radio-group">
            <label>
              <input type="radio" name="reseaux" value="Oui" required />
              Oui
            </label>
            <label>
              <input type="radio" name="reseaux" value="Non" />
              Non
            </label>
          </div>
        </div>

        <div className="field checkbox-consent">
          <label>
            <input type="checkbox" name="confidentialite" required />
            J&apos;accepte la{" "}
            <Link to="/politique-confidentialite">
              politique de confidentialité
            </Link>{" "}
            et le traitement de mes données personnelles.
          </label>
        </div>

        <p className="rgpd-note">
          Les informations collectées via ce formulaire sont utilisées
          uniquement pour traiter votre demande et ne seront jamais partagées.
        </p>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? "Envoi..." : "Envoyer"}
        </button>
      </form>
    </section>
  );
};

export default Contact;
