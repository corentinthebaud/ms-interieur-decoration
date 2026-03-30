import { useState } from "react";
import { Link } from "react-router";
import "./Home.css";

function Home() {
  const images = [
    { src: "/images/bedroom1.png", alt: "Chambre 1" },
    { src: "/images/bedroom2.png", alt: "Chambre 2" },
    { src: "/images/bathroom1.PNG", alt: "Salle de bain 1" },
    { src: "/images/bathroom2.PNG", alt: "Salle de bain 2" },
    { src: "/images/terrasse1.png", alt: "Terrasse 1" },
    { src: "/images/terrasse2.png", alt: "Terrasse 2" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 2 >= images.length ? 0 : prev + 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 2 < 0 ? images.length - 2 : prev - 2));
  };

  return (
    <section className="home">
      <h1 className="title">Réalisations 3D</h1>

      <div className="carousel">
        <button
          className="arrow left-arrow"
          onClick={prevSlide}
          aria-label="Image précédente"
          type="button"
        >
          ❮
        </button>

        <div className="carousel-images">
          <div className="img-wrapper">
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
            />
          </div>

          <div className="img-wrapper">
            <img
              src={images[(currentIndex + 1) % images.length].src}
              alt={images[(currentIndex + 1) % images.length].alt}
            />
          </div>
        </div>

        <button
          className="arrow right-arrow"
          onClick={nextSlide}
          aria-label="Image suivante"
          type="button"
        >
          ❯
        </button>
      </div>

      <article className="presentation">
        <h2 className="bonjour">Bonjour !</h2>

        <p>
          Si vous souhaitez décorer ou aménager votre intérieur.
          <br />
          Que vous soyez <strong>locataire, propriétaire</strong> ou que vous
          <strong> achetiez sur plan</strong> :
          <br />
          Je suis là pour vous aider à vous projeter en vous créant des
          ambiances qui vous ressemblent grâce aux
          <strong> visuels 3D réalistes.</strong>
        </p>

        <h4>Mon maître mot :</h4>

        <p>
          Rendre la décoration intérieure accessible à tous, avec des services
          simples, complets, et surtout 100 % personnalisés.
        </p>

        <div className="email">
          <img src="/images/gmail.png" alt="Logo Gmail" />
          <span>ms.interieurdeco@gmail.com</span>
        </div>

        <p className="contact-text">
          Pour un devis sur mesure contactez-moi par mail.
        </p>
      </article>

      <div className="buttons">
        <Link to="/services" className="btn-outline">
          Mes différentes prestations
        </Link>

        <Link to="/contact" className="btn-filled">
          Me contacter
        </Link>
      </div>
    </section>
  );
}

export default Home;
