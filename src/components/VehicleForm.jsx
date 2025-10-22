import React,{useState} from "react";
import "../styles/VehicleForm.css";
import PredictionWaiting from "./PredictionWaiting";
import ResultPrediction from "./ResultPrediction";
import BrandsData from "../data/Brand.json";
import ModelData from "../data/Model.json"

const VehicleForm = () => {
  const [brandInput, setBrandInput] = useState("");
  const [modelInput, setModelInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [prediction, setPrediction] = useState(null);

    const filteredBrands = BrandsData.brands.filter((brand) =>
    brand.toLowerCase().startsWith(brandInput.toLowerCase())
  );

  const filteredModels = ModelData.Model.filter((model) =>
    model.toLowerCase().startsWith(modelInput.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowResult(false);

    // Simulation d’un délai (ex: appel API backend)
    setTimeout(() => {
      setIsLoading(false);
      setShowResult(true);

      // Exemple de résultat — à remplacer par la vraie prédiction reçue du backend
      setPrediction({
        prixActuel: 15800,
        prixProjete: 12600,
        annee: 2020,
        kilometrage: 45000,
        projection: 2,
        confiance: 87,
      });
    }, 6000);
  };

  return (
    <>
      <div className={`vehicle-page ${showResult ? "blur-active" : ""}`}>
       <div className="page-header">
          <h1 className="page-title">Prédiction du prix de votre voiture</h1>
          <p className="page-subtitle">
             Remplissez le formulaire ci-dessous pour obtenir une estimation précise
           </p>
      </div>
      <div className="vehicle-section">
          <div className="form-container">
      <h2 className="form-title">Informations du véhicule</h2>

      <form className="vehicle-form" onSubmit={handleSubmit}>
        {/* Marque */}
        <div className="form-group">
          <label htmlFor="marque">Marque</label>
          <input type="text" id="marque" name="marque" value={brandInput} onChange={(e) => setBrandInput(e.target.value)} placeholder="Tapez la marque" list="brand-list" />
          <datalist id="brand-list">
            {filteredBrands.map((brand,index)=>(
              <option key={index} value={brand}/>
            ))}
          </datalist>
        </div>

        {/* Modèle */}
        <div className="form-group">
          <label htmlFor="modele">Modèle</label>
           <input type="text" id="modele" name="modele" value={modelInput} onChange={(e) => setModelInput(e.target.value)}  placeholder="Tapez le modèle" list="model-list" />
           <datalist id="model-list">
             {filteredModels.map((model, index) => (
               <option key={index} value={model} />
              ))}
           </datalist>
        </div>

        {/* Année */}
        <div className="form-group">
          <label htmlFor="annee">Année d'achat / fabrication</label>
          <input
            type="text"
            id="annee"
            name="annee"
            placeholder="Ex: 2020"
          />
        </div>

        {/* Kilométrage */}
        <div className="form-group">
          <label htmlFor="kilometrage">Kilométrage actuel (km)</label>
          <input
            type="text"
            id="kilometrage"
            name="kilometrage"
            placeholder="Ex: 45000"
          />
        </div>

        {/* Projection */}
        <div className="form-group">
          <label htmlFor="projection">Projection dans combien d'années ?</label>
          <select id="projection" name="projection">
            <option value="">Sélectionnez une durée</option>
            <option value="1">1 an</option>
            <option value="2">2 ans</option>
            <option value="3">3 ans</option>
            <option value="5">5 ans</option>
          </select>
        </div>

        {/* Bouton */}
        <button type="submit" className="submit-btn">
          Prédire le prix
        </button>
      </form>
      
          </div>
          <div className="prediction-container">
              <PredictionWaiting/>
            </div>
        </div>

        {/* Animation de chargement */}
      {isLoading && (
        <div className="loading-overlay">
          <div className="blur-background" />
          <div className="dots-loader">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}
      </div>

       {/* Résultat de la prédiction */}
       {showResult && prediction && (
        <div className="result-container">
          <ResultPrediction prediction={prediction} />
        </div>
      )}
    </>
  );
};

export default VehicleForm;
