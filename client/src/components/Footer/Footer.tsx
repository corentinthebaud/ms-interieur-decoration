import { Link } from "react-router"; // pour les liens internes
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h1>Ms Intérieur - Décoration</h1>
        <h3>
          Décoratrice d’intérieur - Accompagnement à distance personnalisé
        </h3>
      </div>

      <div className="footer-divider-horizontal"></div>

      <div className="footer-content">
        <div className="footer-left">
          <div className="contact-item">
            <img src="/images/gmail.png" alt="logo gmail" />
            <span>ms.interieurdeco@gmail.com</span>
          </div>

          <div className="contact-item">
            <img src="/images/phone.png" alt="logo phone" />
            <span>06 25 27 16 99</span>
          </div>

          <div className="contact-item">
            <a
              href="https://www.instagram.com/ms__interieur/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/images/instagram.png" alt="logo instagram" />
            </a>
            <span>ms__interieur</span>
          </div>
        </div>

        <div className="footer-divider-vertical"></div>

        <div className="footer-right">
          <p>© 2026 – Tous droits réservés</p>
          <p className="links">
            <Link to="/mentions-legales">Mentions légales</Link> •{" "}
            <Link to="/politique-confidentialite">
              Politique de confidentialité
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
