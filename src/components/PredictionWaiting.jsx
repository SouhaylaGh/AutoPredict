import React from "react";
import "../styles/PredictionWaiting.css";
import { FaChartBar } from "react-icons/fa"; // Icône similaire

const PredictionWaiting = () => {
  return (
    <div className="prediction-card">
      <div className="icon-container">
        <FaChartBar className="icon" />
      </div>
      <h3 className="title">En attente de prédiction</h3>
      <p className="subtitle">
        Remplissez le formulaire et cliquez sur "Prédire le prix" pour voir les résultats
      </p>
    </div>
  );
};

export default PredictionWaiting;

