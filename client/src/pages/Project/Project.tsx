import { useState } from "react";
import "./Project.css";

function Project() {
  const [isAfter1, setIsAfter1] = useState(false);
  const [isAfter2, setIsAfter2] = useState(false);
  const [isAfter3, setIsAfter3] = useState(false);

  return (
    <section className="projects">
      <h1>Mes projets</h1>

      <div className="projects-video">
        <div className="video-container">
          <video autoPlay muted loop playsInline preload="auto">
            <source
              src="/images/video/ms-interieur-video.mp4"
              type="video/mp4"
            />
            Votre navigateur ne supporte pas la vidéo.
          </video>
        </div>
      </div>

      {/* Projet 1 */}
      <article className="project-item">
        <div className="carousel">
          <img
            src={
              isAfter1
                ? "/images/after/terrasseafter.PNG"
                : "/images/before/terrassebefore.png"
            }
            alt="Projet terrasse"
          />

          <div className="controls">
            <button type="button" onClick={() => setIsAfter1(false)}>
              Avant
            </button>
            <button type="button" onClick={() => setIsAfter1(true)}>
              Après
            </button>
          </div>
        </div>

        <div className="project-text">
          <h2>Balcon d’un appartement en location</h2>
          <p>
            Même les logements en location méritent d'être sublimés sans
            nécessiter de gros travaux. En tenant compte de l'existant, j'ai
            conçu une décoration méditerranéenne en plein cœur de Bordeaux.
          </p>
        </div>
      </article>

      {/* Projet 2 */}
      <article className="project-item">
        <div className="carousel">
          <img
            src={
              isAfter2
                ? "/images/after/appartementafter.jpg"
                : "/images/before/appartementbefore.JPG"
            }
            alt="Projet appartement"
          />

          <div className="controls">
            <button type="button" onClick={() => setIsAfter2(false)}>
              Avant
            </button>
            <button type="button" onClick={() => setIsAfter2(true)}>
              Après
            </button>
          </div>
        </div>

        <div className="project-text">
          <h2>Appartement rénovation</h2>
          <p>
            Pour ce projet de rénovation, l'objectif était de concevoir un
            aménagement et une décoration qui reflètent les habitudes et les
            goûts du client. Des teintes de vert ont été choisies afin de
            s'harmoniser avec les plantes qui seront intégrées au projet.
          </p>
        </div>
      </article>

      {/* Projet 3 */}
      <article className="project-item">
        <div className="carousel">
          <img
            src={
              isAfter3
                ? "/images/after/renovationafter.jpg"
                : "/images/before/renovationbefore.jpeg"
            }
            alt="Projet rénovation"
          />

          <div className="controls">
            <button type="button" onClick={() => setIsAfter3(false)}>
              Avant
            </button>
            <button type="button" onClick={() => setIsAfter3(true)}>
              Après
            </button>
          </div>
        </div>

        <div className="project-text">
          <h2>Projet de sous-traitance</h2>
          <p>
            Dans ce projet, ma mission était de traduire visuellement les
            demandes d'un maître d'œuvre. Grâce à une fiche technique détaillée,
            j'ai pu créer des illustrations en 3D réalistes qui mettent en
            valeur le travail du client professionnel.
          </p>
        </div>
      </article>
    </section>
  );
}

export default Project;
