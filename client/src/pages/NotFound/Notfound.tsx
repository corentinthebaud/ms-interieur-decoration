import { Link } from "react-router";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-card">
        <p className="not-found-code">404</p>

        <h2>Oups, cette page n'existe pas</h2>

        <p className="not-found-text">
          La page que vous recherchez semble introuvable ou a peut-être été
          déplacée.
        </p>

        <p className="not-found-subtext">
          Vous pouvez revenir à la page d'accueil pour découvrir mes prestations
          et mes projets.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-btn primary">
            Retour à la page d'accueil
          </Link>

          <Link to="/contact" className="not-found-btn secondary">
            Me contacter
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
