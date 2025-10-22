import React from "react";
import "../styles/FeaturesSection.css";

const FeaturesSection = () => {
  return (
    <section className="features-section">
      <div className="features-container">
        <div className="feature-item">
          <h2 className="feature-number">01</h2>
          <h3 className="feature-title">Intelligence artificielle avancée</h3>
          <p className="feature-text">
            Algorithmes d'apprentissage automatique pour des prédictions précises basées
            sur des milliers de données de marché.
          </p>
        </div>

        <div className="feature-item">
          <h2 className="feature-number-1">02</h2>
          <h3 className="feature-title-1">Projections temporelles</h3>
          <p className="feature-text-1">
            Estimez la valeur de votre véhicule dans 1, 3, 5 ans ou plus pour planifier
            vos investissements automobiles.
          </p>
        </div>
      </div>

      <hr className="separator" />

      <div className="cta-container">
        <h2 className="cta-title">Découvrez la valeur de votre voiture</h2>
        <p className="cta-subtitle">Obtenez une estimation précise en quelques clics</p>
        <button className="cta-button">Commencer maintenant</button>
      </div>
    </section>
  );
};

export default FeaturesSection;
