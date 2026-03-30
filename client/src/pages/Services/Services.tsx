import "./Services.css";
import { Link } from "react-router";

function Services() {
  return (
    <section className="services">
      <h1>Prestations</h1>

      <article className="service-presentation">
        <p>
          Dans cette section,{" "}
          <strong>vous trouverez l'ensemble des prestations</strong> que je
          propose.
        </p>

        <p>
          Chaque service est pensé pour vous accompagner dans votre projet de
          décoration intérieure, en s'adaptant à vos besoins et à votre style,
          pour <strong>les professionnels</strong> et{" "}
          <strong>les particuliers</strong>.
        </p>

        <p>
          <strong>Toutes les prestations sont réalisées à distance.</strong>{" "}
          Cela me permet de vous accompagner efficacement, où que vous soyez,
          avec la même qualité de suivi et d'attention portée aux détails.
        </p>
      </article>

      <div className="services-grid">
        <article className="customer">
          <h3>Pour les particuliers</h3>

          <h4>Ce que vous envoyez :</h4>
          <ul>
            <li>Un plan métré ou croquis</li>
            <li>Des photos de la pièce sous plusieurs angles</li>
            <li>
              Des photos et mesures des meubles que vous souhaitez conserver
            </li>
            <li>Le budget à respecter</li>
          </ul>

          <h4>Ce que vous recevez :</h4>
          <ul>
            <li>Un moodboard</li>
            <li>Des photos 3D réalistes</li>
            <li>Une vidéo immersive en 360°</li>
            <li>Une liste shopping pour les matériaux et mobiliers</li>
            <li>Des plans pour des meubles sur mesure </li>
          </ul>

          <p className="option">
            Option possible : Une seconde proposition du projet
          </p>

          <p className="price">À partir de 250€</p>

          <Link to="/contact" className="service-btn">
            Ça m'intéresse
          </Link>
        </article>
        <article className="professional-customer">
          <h3>Pour les professionnels</h3>

          <p className="pro-description">
            {" "}
            Vous êtes architecte, promoteur ou agent immobilier ? Vous avez
            besoin de modélisations 3D pour donner vie à vos projets ? Gagnez du
            temps en sous-traitant la réalisation de vos visuels 3D avec Ms
            Intérieur.
          </p>

          <p>
            Plans 3D simples sur SketchUp ou visuels réalistes sur Twinmotion.
          </p>
          <p>
            Pour me contacter envoyer directement un mail à
            <strong> ms.interieurdeco@gmail.com</strong>.
          </p>
          <p className="price">À partir de 20€ le m²</p>
        </article>
      </div>
    </section>
  );
}

export default Services;
