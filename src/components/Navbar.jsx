import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">AutoPredict</div>
      <ul className="navbar-links">
        <li><a href="#" >Accueil</a></li>
        <li><a href="#">Prédiction</a></li>
        <li><a href="#">À propos</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
