import React, { useEffect, useState } from "react";
import "../styles/Hero.css";
import img1 from "../assets/images/Capture-2.png";
import img2 from "../assets/images/Capture-3.png";
import img3 from "../assets/images/image.png";
import img4 from "../assets/images/Capture-4.png";
import FeaturesSection from "./FeaturesSection";


const images = [
  { url: img1, price: "28 500 €" },
  { url: img2, price: "32 200 €" },
  { url: img3, price: "19 800 €" },
  { url: img4, price: "24 600 €" },
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // changement chaque 1 seconde

    return () => clearInterval(interval);
  }, []);
  return (
    <>
       <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Prédiction des prix <br /> <span>de voitures</span>
        </h1>
        <p className="hero-subtitle">
          Cette application permet d'estimer la valeur actuelle d'une voiture
          et de prédire son prix de revente après quelques années, en utilisant
          l'intelligence artificielle.
        </p>
        <button className="hero-button">Commencer la prédiction</button>
      </div>
       </section>
       <div>
       <div className="slider">
      <div
        className="slide"
        style={{ backgroundImage: `url(${images[currentIndex].url})` }}
      >
        <div className="overlay">
          <p className="estimation">Estimation actuelle</p>
          <h2 className="price">{images[currentIndex].price}</h2>
        </div>
      </div>
      <div className="indicators">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
          ></span>
        ))}
      </div>
    </div>
    <div>

    </div>
       </div>
       <div>
          <FeaturesSection/>
       </div>
   </>
  );
};

export default Hero;

