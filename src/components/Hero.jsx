import "./Hero.css";
import { useEffect, useMemo, useState } from "react";
import { FiArrowRight, FiStar } from "react-icons/fi";

const HERO_IMAGES = [
  "https://www.mode-and-deco.com/wp-content/uploads/2025/07/Coupe-de-cheveux-femme-de-70-ans-avec-lunettes-les-tendances-de-2025.jpg.webp",
  "https://www.masculin.com/wp-content/uploads/sites/2/article/13188/femmes-lunettes-seduction.jpg",
  "https://www.noo-family.fr/wp-content/uploads/2025/09/5442e47e-3c4d-43c4-97eb-f17efe499948.png",
  "https://img.freepik.com/photos-gratuite/jolie-charmante-dame-se-tient-cote_273609-28741.jpg?semt=ais_hybrid&w=740&q=80",
  "https://img.freepik.com/photos-gratuite/mode-portrait-femme-race-mixte-peau-brune-coiffure-africaine-bouclee-fond-rose-vif-portant-veste-hiver-argentee-chapeau-gris_273443-123.jpg?semt=ais_wordcount_boost&w=740&q=80",
];

function Hero() {
  const slides = useMemo(() => [...HERO_IMAGES, HERO_IMAGES[0]], []);
  const [index, setIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  useEffect(() => {
    HERO_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (index !== HERO_IMAGES.length) return undefined;

    const disableTransitionTimer = window.setTimeout(() => {
      setTransitionEnabled(false);
      setIndex(0);
    }, 850);

    const enableTransitionTimer = window.setTimeout(() => {
      setTransitionEnabled(true);
    }, 900);

    return () => {
      window.clearTimeout(disableTransitionTimer);
      window.clearTimeout(enableTransitionTimer);
    };
  }, [index]);

  return (
    <section className="hero" id="accueil" aria-labelledby="hero-title">
      <div
        className="hero-slider"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: transitionEnabled ? "transform 0.85s ease" : "none",
        }}
      >
        {slides.map((img, slideIndex) => (
          <div className={`hero-slide ${slideIndex === index ? "active" : ""}`} key={`${img}-${slideIndex}`}>
            <div className="hero-bg" style={{ backgroundImage: `url(${img})` }} />
          </div>
        ))}
      </div>

      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-copy">
          <span className="hero-badge">
            <FiStar aria-hidden="true" />
            Boutique lunettes · version optimisée
          </span>
          <h1 id="hero-title" className="section-title">
            Des lunettes tendance dans une vitrine plus premium, responsive et mieux référencée.
          </h1>
          <p>
            Cette version améliore la lisibilité, la hiérarchie visuelle et l’expérience mobile tout en
            gardant l’univers mode de ton site.
          </p>

          <div className="hero-actions">
            <a className="hero-primary" href="#nouveautes">
              Voir les nouveautés
              <FiArrowRight aria-hidden="true" />
            </a>
            <a className="hero-secondary" href="#collections">
              Explorer les collections
            </a>
          </div>

          <ul className="hero-highlights" aria-label="Points forts du site">
            <li>Design plus moderne</li>
            <li>Sections mieux structurées</li>
            <li>Base SEO plus propre</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
