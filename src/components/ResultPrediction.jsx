import React from "react";
import "../styles/ResultPrediction.css";
import { Info , SquareMenu} from "lucide-react"; // pour l’icône d’info

const ResultPrediction = ({ prediction }) => {
  return (
    <>
      <div className="result-card">

      {/* Titre avec icône */}
      <div className="result-header">
         <span className="icon-placeholder"><SquareMenu size={16} /></span>
         <h2>Résultats de la prédiction</h2>
      </div>

      {/* Prix actuel */}
      <div className="result-box current">
        <p className="label">Prix actuel estimé</p>
        <h3>{prediction.prixActuel.toLocaleString()} €</h3>
        <p>
          Basé sur l'année {prediction.annee} et {prediction.kilometrage} km
        </p>
      </div>

      {/* Prix projeté */}
      <div className="result-box projected">
        <p className="label">Prix projeté dans {prediction.projection} ans</p>
        <h3>{prediction.prixProjete.toLocaleString()} €</h3>
        <p>
          Soit une dépréciation de{" "}
          {Math.round(
            ((prediction.prixActuel - prediction.prixProjete) /
              prediction.prixActuel) * 100
          )}
          % sur cette période
        </p>
      </div>

      {/* Niveau de confiance */}
      <div className="confidence">
        <p className="label">Niveau de confiance</p>
        <div className="bar">
          <div
            className="fill"
            style={{ width: `${prediction.confiance}%` }}
          ></div>
        </div>
        <span className="confidence-value">{prediction.confiance}%</span>
      </div>

      {/* À propos */}
      </div>
      <div className="about">
        <Info size={50} className="info-icon" />
        <p>
          <strong>À propos de cette estimation</strong><br />
          Cette prédiction est basée sur des algorithmes d'intelligence
          artificielle analysant des milliers de transactions. Les prix réels
          peuvent varier selon l'état du véhicule, les options et les conditions
          du marché.
        </p>
      </div>
   </>
  );
};

export default ResultPrediction;

